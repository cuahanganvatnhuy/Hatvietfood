import { sanitizeNewsContent } from './newsContent';

describe('news content sanitization', () => {
  it('keeps uploaded images and alt text while removing executable attributes', () => {
    const html = sanitizeNewsContent(
      '<p>Chi tiết</p><img src="data:image/png;base64,Zm9v" alt="Ảnh món ăn" onerror="alert(1)"><script>alert(1)</script>'
    );

    expect(html).toContain('src="data:image/png;base64,Zm9v"');
    expect(html).toContain('alt="Ảnh món ăn"');
    expect(html).not.toContain('onerror');
    expect(html).not.toContain('<script');
  });
});
