import { createTaskSchema } from '../src/validators/task.validator';
import { loginSchema } from '../src/validators/auth.validator';
import { Priority, Status } from '@prisma/client';

describe('Validator Unit Tests', () => {
  describe('loginSchema', () => {
    it('should validate correct email and password', () => {
      const validData = { email: 'admin@test.com', password: '123' };
      expect(() => loginSchema.parse(validData)).not.toThrow();
    });

    it('should fail on invalid email format', () => {
      const invalidData = { email: 'not-an-email', password: '123' };
      expect(() => loginSchema.parse(invalidData)).toThrow();
    });
  });

  describe('createTaskSchema', () => {
    it('should fail if due date is before today', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 2);

      const invalidTask = {
        title: 'Past Task',
        priority: Priority.HIGH,
        status: Status.PENDING,
        dueDate: yesterday.toISOString(),
      };

      expect(() => createTaskSchema.parse(invalidTask)).toThrow();
    });

    it('should pass if due date is today or in future', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      const validTask = {
        title: 'Future Task',
        priority: Priority.HIGH,
        status: Status.PENDING,
        dueDate: tomorrow.toISOString(),
      };

      expect(() => createTaskSchema.parse(validTask)).not.toThrow();
    });
  });
});
