// Mock database
let users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date().toISOString() },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date().toISOString() }
];

export const userService = {
  fetchAllUsers: async () => {
    return users;
  },

  fetchUserById: async (id) => {
    return users.find(user => user.id === id);
  },

  createNewUser: async (input) => {
    const newUser = {
      id: String(users.length + 1),
      ...input,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return newUser;
  },

  updateExistingUser: async (id, input) => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    users[userIndex] = { ...users[userIndex], ...input };
    return users[userIndex];
  },

  deleteExistingUser: async (id) => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    users.splice(userIndex, 1);
    return true;
  }
};