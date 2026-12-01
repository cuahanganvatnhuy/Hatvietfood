const siteUrl = 'https://thucphamnp.com';

export const createProductSlug = (value) => String(value || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/gi, 'd')
  .toLocaleLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 90);

export const getProductPathSegment = (product) => {
  const slug = createProductSlug(product.slug || product.name) || 'san-pham';
  const idSuffix = String(product.id || '').slice(-6).toLocaleLowerCase();
  return idSuffix ? `${slug}-${idSuffix}` : slug;
};

export const getProductSeoImageUrls = (product) => {
  const values = Array.isArray(product.imageUrls) && product.imageUrls.length > 0
    ? product.imageUrls
    : [product.imageUrl || ''];
  const safeId = String(product.id || '').replace(/[^a-zA-Z0-9_-]/g, '-');

  return values.flatMap((value, index) => {
    const image = String(value || '');
    if (/^https?:\/\//i.test(image)) return [image];
    const dataUrl = image.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,/i);
    if (!dataUrl || !safeId) return [];
    const extension = dataUrl[1].toLowerCase() === 'image/jpeg'
      ? 'jpg'
      : dataUrl[1].split('/')[1];
    return [`${siteUrl}/product-images/${safeId}-${index + 1}.${extension}`];
  });
};
