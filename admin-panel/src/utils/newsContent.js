const allowedTags = new Set([
  'A', 'B', 'BLOCKQUOTE', 'BR', 'DIV', 'EM', 'FIGCAPTION', 'FIGURE', 'H2',
  'H3', 'I', 'IMG', 'LI', 'OL', 'P', 'S', 'SPAN', 'STRONG', 'U', 'UL'
]);
const blockedTags = new Set(['IFRAME', 'OBJECT', 'SCRIPT', 'STYLE', 'SVG', 'VIDEO', 'AUDIO']);

const isSafeLink = (value) => /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(value);
const isSafeImage = (value) => /^(https?:\/\/|\/(?!\/)|data:image\/(?:jpeg|png|webp|gif);base64,)/i.test(value);

const sanitizeNode = (node, targetDocument) => {
  if (node.nodeType === Node.TEXT_NODE) {
    return targetDocument.createTextNode(node.textContent || '');
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const tagName = node.tagName.toUpperCase();
  if (blockedTags.has(tagName)) return null;

  if (tagName === 'IMG') {
    const src = (node.getAttribute('src') || '').trim();
    if (!isSafeImage(src)) return null;
    const image = targetDocument.createElement('img');
    image.setAttribute('src', src);
    image.setAttribute('alt', (node.getAttribute('alt') || '').trim().slice(0, 250));
    image.setAttribute('loading', 'lazy');
    return image;
  }

  const children = Array.from(node.childNodes)
    .map((child) => sanitizeNode(child, targetDocument))
    .filter(Boolean);

  if (!allowedTags.has(tagName)) {
    const fragment = targetDocument.createDocumentFragment();
    children.forEach((child) => fragment.appendChild(child));
    return fragment;
  }

  const element = targetDocument.createElement(tagName.toLowerCase());
  children.forEach((child) => element.appendChild(child));
  if (tagName === 'A') {
    const href = (node.getAttribute('href') || '').trim();
    if (isSafeLink(href)) {
      element.setAttribute('href', href);
      element.setAttribute('rel', 'noopener noreferrer');
    }
  }
  return element;
};

export const sanitizeNewsContent = (value) => {
  if (!value) return '';
  const parser = new DOMParser();
  const parsed = parser.parseFromString(String(value), 'text/html');
  const cleanDocument = document.implementation.createHTMLDocument('');
  Array.from(parsed.body.childNodes)
    .map((node) => sanitizeNode(node, cleanDocument))
    .filter(Boolean)
    .forEach((node) => cleanDocument.body.appendChild(node));
  return cleanDocument.body.innerHTML;
};

export const getNewsContentText = (value) => {
  if (!value) return '';
  const parser = new DOMParser();
  return parser.parseFromString(String(value), 'text/html').body.textContent || '';
};

export const escapeNewsText = (value) => String(value || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/\n/g, '<br>');
