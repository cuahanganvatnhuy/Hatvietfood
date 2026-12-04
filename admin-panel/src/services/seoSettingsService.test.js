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
