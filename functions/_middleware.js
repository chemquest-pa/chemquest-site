// Sends visitors from the old and www addresses to https://chemquestpa.org (same page), so old links keep working.
// Preview copies (like abc123.chemquest.pages.dev) are left alone.
const OLD = ['chemquest.pages.dev', 'www.chemquestpa.org'];

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (!OLD.includes(url.hostname)) return next();
  url.hostname = 'chemquestpa.org';
  return Response.redirect(url.href, 301);
}
