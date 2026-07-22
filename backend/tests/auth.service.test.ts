import { AuthService } from '../src/services/auth.service';
import { IUserRepository } from '../src/repositories/user.repository';
import { UnauthorizedError } from '../src/utils/errors.util';
import * as passwordUtils from '../src/utils/password.util';
import * as jwtUtils from '../src/utils/jwt.util';

describe('AuthService Unit Tests', () => {
  let authService: AuthService;
  let mockUserRepository: jest.Mocked<IUserRepository>;

  beforeEach(() => {
    mockUserRepository = {
      findByEmail: jest.fn(),
      findById: jest.fn(),
      updateRefreshToken: jest.fn(),
    };
    authService = new AuthService(mockUserRepository);
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should throw UnauthorizedError if user is not found', async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);

      await expect(
        authService.login({ email: 'nonexistent@test.com', password: 'password' })
      ).rejects.toThrow(UnauthorizedError);
    });

    it('should throw UnauthorizedError if password does not match', async () => {
      const mockUser = {
        id: 'user-123',
        name: 'Test User',
        email: 'admin@test.com',
        password: 'hashedpassword',
        refreshToken: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      jest.spyOn(passwordUtils, 'comparePassword').mockResolvedValue(false);

      await expect(
        authService.login({ email: 'admin@test.com', password: 'wrongpassword' })
      ).rejects.toThrow(UnauthorizedError);
    });

    it('should return user and tokens on valid credentials', async () => {
      const mockUser = {
        id: 'user-123',
        name: 'Test User',
        email: 'admin@test.com',
        password: 'hashedpassword',
        refreshToken: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockUserRepository.updateRefreshToken.mockResolvedValue({
        ...mockUser,
        refreshToken: 'mock-refresh-token',
      });
      jest.spyOn(passwordUtils, 'comparePassword').mockResolvedValue(true);
      jest.spyOn(jwtUtils, 'generateAccessToken').mockReturnValue('mock-access-token');
      jest.spyOn(jwtUtils, 'generateRefreshToken').mockReturnValue('mock-refresh-token');

      const result = await authService.login({
        email: 'admin@test.com',
        password: '123456',
      });

      expect(result.user.email).toBe('admin@test.com');
      expect(result.tokens.accessToken).toBe('mock-access-token');
      expect(result.tokens.refreshToken).toBe('mock-refresh-token');
    });
  });
});
