import { get, ref } from 'firebase/database';
import { db } from './firebase';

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

export const loadSeoSettings = async () => {
  const snapshot = await get(ref(db, 'seoSettings'));
  const settings = snapshot.exists() ? snapshot.val() : {};

  return {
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
  };
};
