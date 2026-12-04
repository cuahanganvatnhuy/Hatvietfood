import { get, ref, set } from 'firebase/database';
import { db } from './firebase.js';

const SEO_SETTINGS_PATH = 'seoSettings';
const LEGAL_COMPANY_NAME = 'Công ty TNHH Hạt Việt Food';

const includeLegalCompanyName = (value, maxLength, separator) => {
  const text = String(value || '').trim();
  if (!text || text.toLocaleLowerCase().includes(LEGAL_COMPANY_NAME.toLocaleLowerCase())) return text;

  const suffix = `${separator}${LEGAL_COMPANY_NAME}`;
  const prefix = text.slice(0, Math.max(0, maxLength - suffix.length)).trimEnd();
  return `${prefix}${suffix}`;
};

export const defaultSeoSettings = {
  siteName: 'Hạt Việt Food',
  homeTitle: 'Hạt Việt Food | Công ty TNHH Hạt Việt Food',
  homeDescription: 'Khám phá sản phẩm và đặt hàng trực tuyến từ Hạt Việt Food (Công ty TNHH Hạt Việt Food).',
  shareImageUrl: 'https://haviya.vn/hatviet-logo.png'
};

const normalizeSettings = (settings = {}) => ({
  siteName: typeof settings.siteName === 'string' ? settings.siteName : defaultSeoSettings.siteName,
  homeTitle: includeLegalCompanyName(
    typeof settings.homeTitle === 'string' ? settings.homeTitle : defaultSeoSettings.homeTitle,
    70,
    ' | '
  ),
  homeDescription: includeLegalCompanyName(
    typeof settings.homeDescription === 'string' ? settings.homeDescription : defaultSeoSettings.homeDescription,
    160,
    ' '
  ),
  shareImageUrl: typeof settings.shareImageUrl === 'string'
    ? settings.shareImageUrl
    : defaultSeoSettings.shareImageUrl
});

export const loadSeoSettings = async () => {
  const snapshot = await get(ref(db, SEO_SETTINGS_PATH));
  return normalizeSettings(snapshot.exists() ? snapshot.val() : {});
};

export const saveSeoSettings = async (settings) => {
  const normalizedSettings = normalizeSettings(settings);
  const siteName = normalizedSettings.siteName.trim();
  const homeTitle = normalizedSettings.homeTitle.trim();
  const homeDescription = normalizedSettings.homeDescription.trim();
  const shareImageUrl = normalizedSettings.shareImageUrl.trim();

  if (!siteName || siteName.length > 80) {
    throw new Error('Tên thương hiệu cần có từ 1 đến 80 ký tự.');
  }
  if (!homeTitle || homeTitle.length > 70) {
    throw new Error('Tiêu đề trang chủ cần có từ 1 đến 70 ký tự.');
  }
  if (!homeDescription || homeDescription.length > 160) {
    throw new Error('Mô tả trang chủ cần có từ 1 đến 160 ký tự.');
  }
  if (shareImageUrl) {
    try {
      const imageUrl = new URL(shareImageUrl);
      if (!['http:', 'https:'].includes(imageUrl.protocol)) throw new Error();
    } catch {
      throw new Error('Ảnh chia sẻ cần là URL bắt đầu bằng http:// hoặc https://.');
    }
  }

  const savedSettings = {
    siteName,
    homeTitle,
    homeDescription,
    shareImageUrl,
    updatedAt: new Date().toISOString()
  };
  await set(ref(db, SEO_SETTINGS_PATH), savedSettings);
  return normalizeSettings(savedSettings);
};
