jest.mock('./firebase.js', () => ({ db: {} }));
jest.mock('firebase/database', () => ({
  get: jest.fn(),
  ref: jest.fn((database, path) => ({ path }))
}));

import { get, ref } from 'firebase/database';
import { loadSeoSettings } from './seoSettingsService.js';

beforeEach(() => {
  jest.clearAllMocks();
  get.mockResolvedValue({
    exists: () => false,
    val: () => null
  });
});

test('uses the Haviya domain in the default share image URL', async () => {
  await expect(loadSeoSettings()).resolves.toEqual(expect.objectContaining({
    shareImageUrl: 'https://haviya.vn/hatviet-logo.png'
  }));
  expect(ref).toHaveBeenCalledWith({}, 'seoSettings');
});

test('adds the registered company name to previously saved SEO settings', async () => {
  get.mockResolvedValue({
    exists: () => true,
    val: () => ({ homeTitle: 'Hạt Việt Food | Cửa hàng trực tuyến' })
  });

  const settings = await loadSeoSettings();

  expect(settings.homeTitle).toBe('Hạt Việt Food | Cửa hàng trực tuyến | Công ty TNHH Hạt Việt Food');
  expect(settings.homeTitle.length).toBeLessThanOrEqual(70);
  expect(settings.homeDescription).toContain('Công ty TNHH Hạt Việt Food');
});
