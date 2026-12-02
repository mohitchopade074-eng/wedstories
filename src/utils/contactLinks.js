export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber || '').replace(/\D/g, '');
  const encodedText = encodeURIComponent(message || '');
  if (!cleanNumber) {
    return `https://wa.me/?text=${encodedText}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

export function buildProjectEnquiryWhatsAppUrl(siteSettings, project) {
  const number = siteSettings?.contact?.whatsappNumber || '';
  const brand = siteSettings?.brandName || 'WedStories';
  const message = project
    ? `Hello ${brand}, I viewed the "${project.title}" (${project.category}) story on your portfolio and would love to enquire about availability and photography packages.`
    : siteSettings?.contact?.whatsappDefaultMessage ||
      `Hello ${brand}, I would like to enquire about photography availability.`;

  return buildWhatsAppUrl(number, message);
}

export function buildMailtoUrl({ email, subject, body }) {
  if (!email) return '#';
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}
