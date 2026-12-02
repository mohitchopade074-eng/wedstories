import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

function safeResolve(repoRoot, targetPath) {
  const root = path.resolve(repoRoot);
  const resolved = path.resolve(root, String(targetPath || ''));
  const rel = path.relative(root, resolved);
  if (rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
    throw new Error('Path must resolve inside repository root');
  }
  if (rel.split(/[\\/]/).some((part) => part.toLowerCase() === '.git')) {
    throw new Error('Access to .git is forbidden');
  }
  return resolved;
}

function toPosix(p) {
  return p.replace(/\\/g, '/');
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function listFiles(dir, ext, depth) {
  if (depth <= 0) return [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const nested = await Promise.all(
      entries
        .filter((e) => e.name !== '.git')
        .map(async (entry) => {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            return listFiles(full, ext, depth - 1);
          }
          if (!ext || full.endsWith(ext)) {
            return [full];
          }
          return [];
        })
    );
    return nested.flat();
  } catch {
    return [];
  }
}

async function readEntry(repoRoot, relPath, label) {
  try {
    const abs = safeResolve(repoRoot, relPath);
    const buf = await fs.readFile(abs);
    return {
      data: buf.toString('utf8'),
      file: {
        path: toPosix(relPath),
        ...(label ? { label } : {}),
        id: sha256(buf)
      }
    };
  } catch {
    return {
      data: null,
      file: {
        path: toPosix(relPath),
        ...(label ? { label } : {}),
        id: null
      }
    };
  }
}

async function readMedia(repoRoot, relPath) {
  const abs = safeResolve(repoRoot, relPath);
  const buf = await fs.readFile(abs);
  return {
    id: sha256(buf),
    content: buf.toString('base64'),
    encoding: 'base64',
    path: toPosix(relPath),
    name: path.basename(abs)
  };
}

export async function handleLocalCmsAction(repoRoot, body) {
  const { action, params = {} } = body || {};

  switch (action) {
    case 'info':
      return {
        repo: path.basename(repoRoot),
        publish_modes: ['simple'],
        type: 'local_fs'
      };

    case 'entriesByFolder': {
      const folder = safeResolve(repoRoot, params.folder || '');
      const ext = params.extension
        ? `.${String(params.extension).replace(/^\./, '')}`
        : '';
      const depth = Number(params.depth || 1);
      const files = await listFiles(folder, ext, depth);
      return Promise.all(
        files.map((abs) => readEntry(repoRoot, path.relative(repoRoot, abs)))
      );
    }

    case 'entriesByFiles': {
      const files = Array.isArray(params.files) ? params.files : [];
      return Promise.all(
        files.map((f) => readEntry(repoRoot, f.path, f.label))
      );
    }

    case 'getEntry':
      return readEntry(repoRoot, params.path);

    case 'persistEntry': {
      const dataFiles = params.dataFiles || (params.entry ? [params.entry] : []);
      const assets = Array.isArray(params.assets) ? params.assets : [];

      for (const df of dataFiles) {
        const abs = safeResolve(repoRoot, df.newPath || df.path);
        await fs.mkdir(path.dirname(abs), { recursive: true });
        await fs.writeFile(abs, df.raw, 'utf8');
        if (df.newPath && toPosix(df.newPath) !== toPosix(df.path)) {
          const oldAbs = safeResolve(repoRoot, df.path);
          await fs.unlink(oldAbs).catch(() => {});
        }
      }

      for (const asset of assets) {
        const abs = safeResolve(repoRoot, asset.path);
        await fs.mkdir(path.dirname(abs), { recursive: true });
        await fs.writeFile(abs, Buffer.from(asset.content, asset.encoding || 'base64'));
      }

      return { message: 'entry persisted' };
    }

    case 'getMedia': {
      const folder = safeResolve(repoRoot, params.mediaFolder || 'public/uploads');
      const files = await listFiles(folder, '', 1);
      return Promise.all(
        files.map((abs) => readMedia(repoRoot, path.relative(repoRoot, abs)))
      );
    }

    case 'getMediaFile':
      return readMedia(repoRoot, params.path);

    case 'persistMedia': {
      const asset = params.asset;
      const abs = safeResolve(repoRoot, asset.path);
      await fs.mkdir(path.dirname(abs), { recursive: true });
      await fs.writeFile(abs, Buffer.from(asset.content, asset.encoding || 'base64'));
      return readMedia(repoRoot, asset.path);
    }

    case 'deleteFile': {
      const abs = safeResolve(repoRoot, params.path);
      await fs.unlink(abs).catch(() => {});
      return { message: `deleted file ${params.path}` };
    }

    case 'deleteFiles': {
      const paths = Array.isArray(params.paths) ? params.paths : [];
      await Promise.all(
        paths.map(async (p) => {
          const abs = safeResolve(repoRoot, p);
          await fs.unlink(abs).catch(() => {});
        })
      );
      return { message: `deleted files ${paths.join(', ')}` };
    }

    case 'getDeployPreview':
      return null;

    default:
      throw Object.assign(new Error(`Unknown action ${action}`), { status: 422 });
  }
}
