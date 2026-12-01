import { createNewsSlug, getNewsPathSegment, getNewsSeoImageUrls } from './newsSeo';

describe('news SEO URLs', () => {
  it('creates lowercase slugs from Vietnamese headlines', () => {
    expect(createNewsSlug('Cách Bảo Quản Thực Phẩm Tươi Ngon')).toBe('cach-bao-quan-thuc-pham-tuoi-ngon');
  });

  it('keeps article URLs unique when headlines match', () => {
    expect(getNewsPathSegment({ id: 'articleXYZ789', title: 'Tin mới' })).toBe('tin-moi-xyz789');
  });

  it('maps cover and inline images to public SEO asset URLs', () => {
    expect(getNewsSeoImageUrls({
      id: 'articleXYZ789',
      imageUrl: 'data:image/jpeg;base64,Zm9v',
      content: '<figure><img src="data:image/png;base64,YmFy" alt="Món ăn"></figure>'
    })).toEqual([
      'https://thucphamnp.com/news-images/articleXYZ789-1.jpg',
      'https://thucphamnp.com/news-images/articleXYZ789-2.png'
    ]);
  });
});
