import { userController } from '../../controllers/user.controller.js';
import { Context, CreateUserInput, UpdateUserInput, User } from '../../types/index.js';

export const resolvers = {
  Query: {
    hello: (): string => 'Hello from Apollo GraphQL!',
    users: async (_parent: unknown, _args: unknown, _context: Context): Promise<User[]> => {
      return await userController.getAllUsers();
    },
    user: async (_parent: unknown, { id }: { id: string }, _context: Context): Promise<User | null> => {
      return await userController.getUserById(id);
    }
  },
  Mutation: {
    createUser: async (_parent: unknown, { input }: { input: CreateUserInput }, _context: Context): Promise<User> => {
      return await userController.createUser(input);
    },
    updateUser: async (_parent: unknown, { id, input }: { id: string; input: UpdateUserInput }, _context: Context): Promise<User> => {
      return await userController.updateUser(id, input);
    },
    deleteUser: async (_parent: unknown, { id }: { id: string }, _context: Context): Promise<boolean> => {
      return await userController.deleteUser(id);
    }
  }
};

