import { CreateUserInput, UpdateUserInput, User } from '../types/index.js';

// Mock database
let users: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date().toISOString() },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date().toISOString() }
];

export const userService = {
  fetchAllUsers: async (): Promise<User[]> => {
    return users;
  },

  fetchUserById: async (id: string): Promise<User | undefined> => {
    return users.find(user => user.id === id);
  },

  createNewUser: async (input: CreateUserInput): Promise<User> => {
    const newUser: User = {
      id: String(users.length + 1),
      ...input,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return newUser;
  },

  updateExistingUser: async (id: string, input: UpdateUserInput): Promise<User> => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    users[userIndex] = { ...users[userIndex], ...input };
    return users[userIndex];
  },

  deleteExistingUser: async (id: string): Promise<boolean> => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    users.splice(userIndex, 1);
    return true;
  }
};

