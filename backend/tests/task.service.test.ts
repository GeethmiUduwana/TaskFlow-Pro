import { TaskService } from '../src/services/task.service';
import { ITaskRepository } from '../src/repositories/task.repository';
import { NotFoundError, ForbiddenError } from '../src/utils/errors.util';
import { Priority, Status } from '@prisma/client';

describe('TaskService Unit Tests', () => {
  let taskService: TaskService;
  let mockTaskRepository: jest.Mocked<ITaskRepository>;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findUserTaskById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      getStats: jest.fn(),
    };
    taskService = new TaskService(mockTaskRepository);
    jest.clearAllMocks();
  });

  describe('getTaskById', () => {
    it('should throw NotFoundError if task does not exist', async () => {
      mockTaskRepository.findById.mockResolvedValue(null);

      await expect(taskService.getTaskById('invalid-id', 'user-1')).rejects.toThrow(NotFoundError);
    });

    it('should throw ForbiddenError if task belongs to another user', async () => {
      const mockTask = {
        id: 'task-1',
        title: 'Other Task',
        description: 'Desc',
        priority: Priority.HIGH,
        status: Status.PENDING,
        dueDate: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'other-user',
      };

      mockTaskRepository.findById.mockResolvedValue(mockTask);

      await expect(taskService.getTaskById('task-1', 'user-1')).rejects.toThrow(ForbiddenError);
    });

    it('should return task if valid user and exists', async () => {
      const mockTask = {
        id: 'task-1',
        title: 'User Task',
        description: 'Desc',
        priority: Priority.HIGH,
        status: Status.PENDING,
        dueDate: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1',
      };

      mockTaskRepository.findById.mockResolvedValue(mockTask);

      const result = await taskService.getTaskById('task-1', 'user-1');
      expect(result.id).toBe('task-1');
      expect(result.title).toBe('User Task');
    });
  });
});
