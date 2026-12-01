export const createNewsSlug = (value) => String(value || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/gi, 'd')
  .toLocaleLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 90);

export const getNewsPathSegment = (news) => {
  const slug = createNewsSlug(news.slug || news.title) || 'bai-viet';
  const idSuffix = String(news.id || '').slice(-6).toLocaleLowerCase();
  return idSuffix ? `${slug}-${idSuffix}` : slug;
};

export const getNewsSeoImageUrls = (news) => {
  const safeId = String(news.id || '').replace(/[^a-zA-Z0-9_-]/g, '-');
  const sources = [news.imageUrl || ''];
  const contentImages = String(news.content || '').matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi);
  for (const match of contentImages) sources.push(match[1]);

  return sources.flatMap((source, index) => {
    const image = String(source || '');
    if (/^https?:\/\//i.test(image)) return [image];
    const dataUrl = image.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,/i);
    if (!dataUrl || !safeId) return [];
    const extension = dataUrl[1].toLowerCase() === 'image/jpeg'
      ? 'jpg'
      : dataUrl[1].split('/')[1];
    return [`https://thucphamnp.com/news-images/${safeId}-${index + 1}.${extension}`];
  });
};
