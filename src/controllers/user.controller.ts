import { userService } from '../services/user.service.js';
import { CreateUserInput, UpdateUserInput, User } from '../types/index.js';

export const userController = {
  getAllUsers: async (): Promise<User[]> => {
    try {
      return await userService.fetchAllUsers();
    } catch (error) {
      throw new Error(`Failed to fetch users: ${(error as Error).message}`);
    }
  },

  getUserById: async (id: string): Promise<User | null> => {
    try {
      const user = await userService.fetchUserById(id);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    } catch (error) {
      throw new Error(`Failed to fetch user: ${(error as Error).message}`);
    }
  },

  createUser: async (input: CreateUserInput): Promise<User> => {
    try {
      return await userService.createNewUser(input);
    } catch (error) {
      throw new Error(`Failed to create user: ${(error as Error).message}`);
    }
  },

  updateUser: async (id: string, input: UpdateUserInput): Promise<User> => {
    try {
      return await userService.updateExistingUser(id, input);
    } catch (error) {
      throw new Error(`Failed to update user: ${(error as Error).message}`);
    }
  },

  deleteUser: async (id: string): Promise<boolean> => {
    try {
      return await userService.deleteExistingUser(id);
    } catch (error) {
      throw new Error(`Failed to delete user: ${(error as Error).message}`);
    }
  }
};

