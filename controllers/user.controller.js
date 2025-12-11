import { userService } from '../services/user.service.js';

export const userController = {
  getAllUsers: async () => {
    try {
      return await userService.fetchAllUsers();
    } catch (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }
  },

  getUserById: async (id) => {
    try {
      const user = await userService.fetchUserById(id);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    } catch (error) {
      throw new Error(`Failed to fetch user: ${error.message}`);
    }
  },

  createUser: async (input) => {
    try {
      return await userService.createNewUser(input);
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  },

  updateUser: async (id, input) => {
    try {
      return await userService.updateExistingUser(id, input);
    } catch (error) {
      throw new Error(`Failed to update user: ${error.message}`);
    }
  },

  deleteUser: async (id) => {
    try {
      return await userService.deleteExistingUser(id);
    } catch (error) {
      throw new Error(`Failed to delete user: ${error.message}`);
    }
  }
};