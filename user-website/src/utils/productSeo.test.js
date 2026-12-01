import {
  createProductSlug,
  getProductPathSegment,
  getProductSeoImageUrls
} from './productSeo';

describe('product SEO URLs', () => {
  it('creates a lowercase, accent-free slug for Vietnamese names', () => {
    expect(createProductSlug('Viên Thả Lẩu Thập Cẩm')).toBe('vien-tha-lau-thap-cam');
  });

  it('adds a stable product identifier so products with the same name have unique URLs', () => {
    expect(getProductPathSegment({ id: 'productABC123', name: 'Bánh gạo' }))
      .toBe('banh-gao-abc123');
  });

  it('maps uploaded data images to their generated public image URLs', () => {
    expect(getProductSeoImageUrls({
      id: 'productABC123',
      imageUrls: ['data:image/jpeg;base64,Zm9v']
    })).toEqual(['https://thucphamnp.com/product-images/productABC123-1.jpg']);
  });
});
