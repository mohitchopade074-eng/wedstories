import path from 'node:path';
import { getSessionFromRequest } from './_adminAuth.js';

const DEFAULT_REPO = 'mohitchopade074-eng/wedstories';
const DEFAULT_BRANCH = 'main';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb'
    }
  }
};

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function normalizeRepoPath(p = '') {
  return String(p).replace(/\\/g, '/').replace(/^\/+/, '');
}

async function ghFetch(token, repo, endpoint, options = {}) {
  const url = `https://api.github.com/repos/${repo}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  if (res.status === 204) return null;
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { message: text };
  }

  if (!res.ok) {
    const err = new Error(json?.message || `GitHub API error (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return json;
}

async function getFileRecord(token, repo, branch, filePath, label) {
  const cleanPath = normalizeRepoPath(filePath);
  try {
    const item = await ghFetch(
      token,
      repo,
      `/contents/${encodeURI(cleanPath)}?ref=${encodeURIComponent(branch)}`
    );
    const contentBase64 = (item.content || '').replace(/\n/g, '');
    const data = Buffer.from(contentBase64, 'base64').toString('utf8');
    return {
      data,
      file: {
        path: cleanPath,
        ...(label ? { label } : {}),
        id: item.sha
      }
    };
  } catch (err) {
    if (err.status === 404) {
      return {
        data: null,
        file: {
          path: cleanPath,
          ...(label ? { label } : {}),
          id: null
        }
      };
    }
    throw err;
  }
}

async function getBlobAsMedia(token, repo, sha, filePath) {
  const cleanPath = normalizeRepoPath(filePath);
  const blob = await ghFetch(token, repo, `/git/blobs/${sha}`);
  const content = (blob.content || '').replace(/\n/g, '');
  return {
    id: sha,
    content,
    encoding: 'base64',
    path: cleanPath,
    name: path.posix.basename(cleanPath)
  };
}

async function getMediaFileRecord(token, repo, branch, filePath) {
  const cleanPath = normalizeRepoPath(filePath);
  const meta = await ghFetch(
    token,
    repo,
    `/contents/${encodeURI(cleanPath)}?ref=${encodeURIComponent(branch)}`
  );
  if (meta.content) {
    return {
      id: meta.sha,
      content: meta.content.replace(/\n/g, ''),
      encoding: 'base64',
      path: cleanPath,
      name: meta.name || path.posix.basename(cleanPath)
    };
  }
  return getBlobAsMedia(token, repo, meta.sha, cleanPath);
}

async function commitTreeChanges(token, repo, branch, message, entries) {
  const ref = await ghFetch(
    token,
    repo,
    `/git/ref/heads/${encodeURIComponent(branch)}`
  );
  const baseCommitSha = ref.object.sha;
  const baseCommit = await ghFetch(token, repo, `/git/commits/${baseCommitSha}`);
  const baseTreeSha = baseCommit.tree.sha;

  const treeItems = await Promise.all(
    entries.map(async (item) => {
      if (item.delete) {
        return {
          path: normalizeRepoPath(item.path),
          mode: '100644',
          type: 'blob',
          sha: null
        };
      }
      const blob = await ghFetch(token, repo, '/git/blobs', {
        method: 'POST',
        body: JSON.stringify({
          content: item.content,
          encoding: item.encoding || 'utf-8'
        })
      });
      return {
        path: normalizeRepoPath(item.path),
        mode: '100644',
        type: 'blob',
        sha: blob.sha
      };
    })
  );

  const newTree = await ghFetch(token, repo, '/git/trees', {
    method: 'POST',
    body: JSON.stringify({
      base_tree: baseTreeSha,
      tree: treeItems
    })
  });

  const newCommit = await ghFetch(token, repo, '/git/commits', {
    method: 'POST',
    body: JSON.stringify({
      message,
      tree: newTree.sha,
      parents: [baseCommitSha]
    })
  });

  await ghFetch(token, repo, `/git/refs/heads/${encodeURIComponent(branch)}`, {
    method: 'PATCH',
    body: JSON.stringify({
      sha: newCommit.sha
    })
  });

  return newCommit;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const session = getSessionFromRequest(req);
  if (!session.configured || !session.authenticated) {
    res.status(401).json({
      error: 'Authentication required. Please sign in at /admin/.'
    });
    return;
  }

  const token = (process.env.GITHUB_TOKEN || '').trim();
  const repo = (process.env.GITHUB_REPO || DEFAULT_REPO).trim();
  const branch = (process.env.GITHUB_BRANCH || DEFAULT_BRANCH).trim();

  if (!token) {
    res.status(503).json({
      error:
        'Missing GITHUB_TOKEN environment variable on Vercel. Add a GitHub Personal Access Token (Contents: Read & Write) in Vercel Project Settings.'
    });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const { action, params = {} } = body || {};

    switch (action) {
      case 'info': {
        res.status(200).json({
          repo: repo.split('/').pop(),
          publish_modes: ['simple'],
          type: 'github_proxy'
        });
        return;
      }

      case 'entriesByFolder': {
        const folder = normalizeRepoPath(params.folder || '').replace(/\/+$/, '');
        const ext = params.extension ? `.${String(params.extension).replace(/^\./, '')}` : '';
        const depth = Number(params.depth || 1);
        const activeBranch = params.branch || branch;

        const ref = await ghFetch(
          token,
          repo,
          `/git/ref/heads/${encodeURIComponent(activeBranch)}`
        );
        const treeData = await ghFetch(
          token,
          repo,
          `/git/trees/${ref.object.sha}?recursive=1`
        );

        const prefix = folder ? `${folder}/` : '';
        const matchingFiles = (treeData.tree || []).filter((node) => {
          if (node.type !== 'blob') return false;
          if (!node.path.startsWith(prefix)) return false;
          if (ext && !node.path.endsWith(ext)) return false;
          const rel = node.path.slice(prefix.length);
          const segments = rel.split('/').filter(Boolean);
          return segments.length <= depth;
        });

        const entries = await Promise.all(
          matchingFiles.map(async (node) => {
            const blob = await ghFetch(token, repo, `/git/blobs/${node.sha}`);
            const data = Buffer.from(
              (blob.content || '').replace(/\n/g, ''),
              'base64'
            ).toString('utf8');
            return {
              data,
              file: {
                path: node.path,
                id: node.sha
              }
            };
          })
        );

        res.status(200).json(entries);
        return;
      }

      case 'entriesByFiles': {
        const files = Array.isArray(params.files) ? params.files : [];
        const activeBranch = params.branch || branch;
        const results = await Promise.all(
          files.map((f) =>
            getFileRecord(token, repo, activeBranch, f.path, f.label)
          )
        );
        res.status(200).json(results);
        return;
      }

      case 'getEntry': {
        const activeBranch = params.branch || branch;
        const entry = await getFileRecord(token, repo, activeBranch, params.path);
        res.status(200).json(entry);
        return;
      }

      case 'persistEntry': {
        const dataFiles = params.dataFiles || (params.entry ? [params.entry] : []);
        const assets = Array.isArray(params.assets) ? params.assets : [];
        const commitMessage =
          params.options?.commitMessage || `Update CMS content by ${session.username}`;

        const treeChanges = [];

        for (const df of dataFiles) {
          const targetPath = normalizeRepoPath(df.newPath || df.path);
          treeChanges.push({
            path: targetPath,
            content: df.raw,
            encoding: 'utf-8'
          });
          if (df.newPath && normalizeRepoPath(df.newPath) !== normalizeRepoPath(df.path)) {
            treeChanges.push({
              path: normalizeRepoPath(df.path),
              delete: true
            });
          }
        }

        for (const asset of assets) {
          treeChanges.push({
            path: normalizeRepoPath(asset.path),
            content: asset.content,
            encoding: asset.encoding || 'base64'
          });
        }

        await commitTreeChanges(token, repo, branch, commitMessage, treeChanges);
        res.status(200).json({ message: 'entry persisted' });
        return;
      }

      case 'getMedia': {
        const mediaFolder = normalizeRepoPath(params.mediaFolder || 'public/uploads').replace(/\/+$/, '');
        try {
          const items = await ghFetch(
            token,
            repo,
            `/contents/${encodeURI(mediaFolder)}?ref=${encodeURIComponent(branch)}`
          );
          if (!Array.isArray(items)) {
            res.status(200).json([]);
            return;
          }
          const files = items.filter((item) => item.type === 'file');
          const media = await Promise.all(
            files.map((item) => getBlobAsMedia(token, repo, item.sha, item.path))
          );
          res.status(200).json(media);
        } catch (err) {
          if (err.status === 404) {
            res.status(200).json([]);
            return;
          }
          throw err;
        }
        return;
      }

      case 'getMediaFile': {
        const media = await getMediaFileRecord(token, repo, branch, params.path);
        res.status(200).json(media);
        return;
      }

      case 'persistMedia': {
        const asset = params.asset;
        const cleanPath = normalizeRepoPath(asset.path);
        const commitMessage =
          params.options?.commitMessage || `Upload ${path.posix.basename(cleanPath)}`;

        let existingSha;
        try {
          const existing = await ghFetch(
            token,
            repo,
            `/contents/${encodeURI(cleanPath)}?ref=${encodeURIComponent(branch)}`
          );
          existingSha = existing?.sha;
        } catch (err) {
          if (err.status !== 404) throw err;
        }

        const updated = await ghFetch(token, repo, `/contents/${encodeURI(cleanPath)}`, {
          method: 'PUT',
          body: JSON.stringify({
            message: commitMessage,
            content: asset.content,
            branch,
            ...(existingSha ? { sha: existingSha } : {})
          })
        });

        res.status(200).json({
          id: updated?.content?.sha || '',
          content: asset.content,
          encoding: asset.encoding || 'base64',
          path: cleanPath,
          name: path.posix.basename(cleanPath)
        });
        return;
      }

      case 'deleteFile': {
        const cleanPath = normalizeRepoPath(params.path);
        const commitMessage =
          params.options?.commitMessage || `Delete ${cleanPath}`;
        await commitTreeChanges(token, repo, branch, commitMessage, [
          { path: cleanPath, delete: true }
        ]);
        res.status(200).json({ message: `deleted file ${cleanPath}` });
        return;
      }

      case 'deleteFiles': {
        const paths = Array.isArray(params.paths) ? params.paths : [];
        const commitMessage =
          params.options?.commitMessage || `Delete ${paths.length} file(s)`;
        await commitTreeChanges(
          token,
          repo,
          branch,
          commitMessage,
          paths.map((p) => ({ path: normalizeRepoPath(p), delete: true }))
        );
        res.status(200).json({ message: `deleted files ${paths.join(', ')}` });
        return;
      }

      case 'getDeployPreview': {
        res.status(200).json(null);
        return;
      }

      default: {
        res.status(422).json({ error: `Unknown action ${action}` });
      }
    }
  } catch (err) {
    res.status(err.status || 500).json({
      error: err.message || 'CMS proxy operation failed.'
    });
  }
}
