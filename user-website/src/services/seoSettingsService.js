import { get, ref } from 'firebase/database';
import { db } from './firebase';

export const defaultSeoSettings = {
  siteName: 'Hạt Việt Food',
  homeTitle: 'Hạt Việt Food | Cửa hàng trực tuyến',
  homeDescription: 'Khám phá sản phẩm và đặt hàng trực tuyến tại Hạt Việt Food.',
  shareImageUrl: 'https://thucphamnp.com/hatviet-logo.png'
};

export const loadSeoSettings = async () => {
  const snapshot = await get(ref(db, 'seoSettings'));
  const settings = snapshot.exists() ? snapshot.val() : {};

  return {
    siteName: typeof settings.siteName === 'string' ? settings.siteName : defaultSeoSettings.siteName,
    homeTitle: typeof settings.homeTitle === 'string' ? settings.homeTitle : defaultSeoSettings.homeTitle,
    homeDescription: typeof settings.homeDescription === 'string'
      ? settings.homeDescription
      : defaultSeoSettings.homeDescription,
    shareImageUrl: typeof settings.shareImageUrl === 'string'
      ? settings.shareImageUrl
      : defaultSeoSettings.shareImageUrl
  };
};
