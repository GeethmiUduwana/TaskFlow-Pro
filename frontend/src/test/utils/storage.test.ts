import { describe, it, expect, beforeEach } from 'vitest';
import { storage } from '../../utils/storage';

describe('storage utility', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('access token', () => {
    it('returns null when no token is set', () => {
      expect(storage.getAccessToken()).toBeNull();
    });

    it('stores and retrieves access token', () => {
      storage.setAccessToken('abc123');
      expect(storage.getAccessToken()).toBe('abc123');
    });

    it('removes access token', () => {
      storage.setAccessToken('abc123');
      storage.removeAccessToken();
      expect(storage.getAccessToken()).toBeNull();
    });
  });

  describe('refresh token', () => {
    it('returns null when no token is set', () => {
      expect(storage.getRefreshToken()).toBeNull();
    });

    it('stores and retrieves refresh token', () => {
      storage.setRefreshToken('refresh456');
      expect(storage.getRefreshToken()).toBe('refresh456');
    });

    it('removes refresh token', () => {
      storage.setRefreshToken('refresh456');
      storage.removeRefreshToken();
      expect(storage.getRefreshToken()).toBeNull();
    });
  });

  describe('user', () => {
    it('returns null when no user is set', () => {
      expect(storage.getUser()).toBeNull();
    });

    it('stores and retrieves user object', () => {
      const user = { id: '1', name: 'Test', email: 'test@test.com' };
      storage.setUser(user);
      expect(storage.getUser()).toEqual(user);
    });

    it('removes user', () => {
      storage.setUser({ id: '1', name: 'Test' });
      storage.removeUser();
      expect(storage.getUser()).toBeNull();
    });
  });

  describe('theme', () => {
    it('defaults to light', () => {
      expect(storage.getTheme()).toBe('light');
    });

    it('stores and retrieves theme', () => {
      storage.setTheme('dark');
      expect(storage.getTheme()).toBe('dark');
    });
  });

  describe('clearAuth', () => {
    it('removes all auth-related keys', () => {
      storage.setAccessToken('token');
      storage.setRefreshToken('refresh');
      storage.setUser({ id: '1', name: 'Test' });
      storage.setTheme('dark');

      storage.clearAuth();

      expect(storage.getAccessToken()).toBeNull();
      expect(storage.getRefreshToken()).toBeNull();
      expect(storage.getUser()).toBeNull();
      expect(storage.getTheme()).toBe('dark');
    });
  });
});
