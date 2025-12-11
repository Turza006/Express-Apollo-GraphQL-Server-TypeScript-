# Express Apollo GraphQL Server (TypeScript)

A fully-typed Apollo GraphQL server built with Express and TypeScript, following best practices with separated service and controller layers.

## 🚀 Features

- **TypeScript** - Full type safety and IntelliSense support
- **Apollo GraphQL** - Modern GraphQL server with schema-first approach
- **Express** - Fast, minimalist web framework
- **Layered Architecture** - Separated controllers, services, and resolvers
- **Hot Reload** - Development mode with automatic restart on file changes
- **Environment Variables** - Configuration management with dotenv

## 📁 Project Structure

```
src/
├── controllers/          # Controller layer (orchestration)
│   └── user.controller.ts
├── services/            # Service layer (business logic)
│   └── user.service.ts
├── graphql/             # GraphQL schema and resolvers
│   ├── typeDefs/
│   │   └── index.ts
│   ├── resolvers/
│   │   └── index.ts
│   └── schema.ts
├── middlewares/         # Express middlewares
│   └── auth.middleware.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── server.ts           # Application entry point

dist/                   # Compiled JavaScript output
```

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create your `.env` file:
```bash
copy env.txt .env
```

3. Update `.env` with your configuration values

## 📝 Available Scripts

```bash
# Development mode with hot reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Run production build
npm start

# Type check without emitting files
npm run type-check
```

## 🔧 Development

Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`
- GraphQL Playground: `http://localhost:3000/graphql`
- Health Check: `http://localhost:3000/health`

## 📦 Building for Production

1. Build the TypeScript code:
```bash
npm run build
```

2. Run the production server:
```bash
npm start
```

## 🔍 GraphQL Examples

### Query Examples

**Get all users:**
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

**Get single user:**
```graphql
query {
  user(id: "1") {
    id
    name
    email
  }
}
```

### Mutation Examples

**Create user:**
```graphql
mutation {
  createUser(input: {
    name: "John Doe"
    email: "john@example.com"
  }) {
    id
    name
    email
    createdAt
  }
}
```

**Update user:**
```graphql
mutation {
  updateUser(id: "1", input: {
    name: "Jane Doe"
  }) {
    id
    name
    email
  }
}
```

**Delete user:**
```graphql
mutation {
  deleteUser(id: "1")
}
```

## 🏗️ Architecture

### Controller Layer
- Handles orchestration between resolvers and services
- Manages error handling and response formatting
- Located in `src/controllers/`

### Service Layer
- Contains business logic
- Handles data manipulation
- Interacts with data sources (currently in-memory mock data)
- Located in `src/services/`

### GraphQL Layer
- Type definitions define the schema
- Resolvers map GraphQL operations to controller methods
- Located in `src/graphql/`

### Middleware Layer
- Authentication, validation, and other cross-cutting concerns
- Located in `src/middlewares/`

## 🔐 Environment Variables

See `env.txt` for all available configuration options:

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)
- `JWT_SECRET` - JWT secret for authentication
- `DB_*` - Database configuration
- And more...

## 📚 Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript 5.3+
- **Framework**: Express 4.x
- **GraphQL**: Apollo Server 4.x
- **Type Checking**: TypeScript strict mode
- **Dev Tools**: tsx for hot reload

> **Note**: Using Apollo Server 4.x for Node.js 18 compatibility. To use Apollo Server 5.x, upgrade to Node.js 20+.

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for all new files
3. Maintain separation of concerns (controllers/services)
4. Add type definitions for all functions
5. Run `npm run type-check` before committing

## 📄 License

ISC

## 🐛 Troubleshooting

**TypeScript errors:**
```bash
npm run type-check
```

**Clean build:**
```bash
rm -rf dist node_modules
npm install
npm run build
```

**Port already in use:**
Change the `PORT` in your `.env` file

