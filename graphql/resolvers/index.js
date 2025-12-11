import { userController } from '../../controllers/user.controller.js';

export const resolvers = {
  Query: {
    hello: () => 'Hello from Apollo GraphQL!',
    users: async (parent, args, context) => {
      return await userController.getAllUsers();
    },
    user: async (parent, { id }, context) => {
      return await userController.getUserById(id);
    }
  },
  Mutation: {
    createUser: async (parent, { input }, context) => {
      return await userController.createUser(input);
    },
    updateUser: async (parent, { id, input }, context) => {
      return await userController.updateUser(id, input);
    },
    deleteUser: async (parent, { id }, context) => {
      return await userController.deleteUser(id);
    }
  }
};