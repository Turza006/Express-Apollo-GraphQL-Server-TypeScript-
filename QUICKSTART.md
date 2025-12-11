# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
```bash
copy env.txt .env
```
Edit `.env` and update the values as needed (PORT, database credentials, etc.)

### Step 3: Start Development Server
```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot reload enabled.

---

## 📊 GraphQL Playground

Once the server is running, open your browser to:
```
http://localhost:3000/graphql
```

### Try This Query
```graphql
query {
  users {
    id
    name
    email
    createdAt
  }
}
```

### Try This Mutation
```graphql
mutation {
  createUser(input: {
    name: "Alice Johnson"
    email: "alice@example.com"
  }) {
    id
    name
    email
    createdAt
  }
}
```

---

## 🔧 Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Run production build |
| `npm run type-check` | Check types without building |

---

## 📁 Project Structure

```
testing_project/
├── src/                    # TypeScript source code
│   ├── server.ts          # Main entry point
│   ├── types/             # Type definitions
│   ├── controllers/       # Request handlers
│   ├── services/          # Business logic
│   ├── graphql/           # GraphQL schema & resolvers
│   └── middlewares/       # Express middlewares
├── dist/                   # Compiled JavaScript (auto-generated)
├── .env                    # Environment variables (git-ignored)
├── tsconfig.json          # TypeScript configuration
└── package.json           # Project dependencies
```

---

## ✅ What's Included

- ✨ **TypeScript** - Full type safety
- 🚀 **Apollo GraphQL** - Modern API with GraphQL
- ⚡ **Express** - Fast web framework
- 🔄 **Hot Reload** - Automatic restart on file changes
- 🏗️ **Layered Architecture** - Controllers, Services, Resolvers
- 📝 **Environment Config** - Dotenv support
- 🔐 **Auth Middleware** - Ready for authentication

---

## 🎯 Next Steps

1. **Add Database Connection**
   - Replace mock data in `src/services/user.service.ts`
   - Add database client (PostgreSQL, MongoDB, etc.)

2. **Implement Authentication**
   - Update `src/middlewares/auth.middleware.ts`
   - Add JWT token verification

3. **Add More Entities**
   - Create new services, controllers, and GraphQL types
   - Follow the existing pattern for users

4. **Add Validation**
   - Install validation library (e.g., `joi`, `zod`)
   - Add input validation in controllers

5. **Add Testing**
   - Install Jest and testing utilities
   - Write unit tests for services
   - Write integration tests for GraphQL

---

## 🐛 Troubleshooting

**Server won't start?**
- Check if port 3000 is already in use
- Change PORT in `.env` file

**TypeScript errors?**
```bash
npm run type-check
```

**Build issues?**
```bash
rm -rf dist node_modules
npm install
npm run build
```

**Hot reload not working?**
- Make sure you're using `npm run dev` (not `npm start`)
- Check that `tsx` is installed in devDependencies

---

## 📚 Learn More

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Apollo Server Documentation](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Documentation](https://graphql.org/learn/)
- [Express Documentation](https://expressjs.com/)

---

## 🎉 You're All Set!

Your Apollo GraphQL server with TypeScript is ready to go. Start developing with:

```bash
npm run dev
```

Happy coding! 🚀

