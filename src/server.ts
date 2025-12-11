import express, { Request, Response } from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';
import { schema } from './graphql/schema.js';
import { Context } from './types/index.js';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 3000;

const server = new ApolloServer<Context>({
  schema,
  formatError: (error) => {
    console.error('GraphQL Error:', error);
    return error;
  }
});

const startServer = async (): Promise<void> => {
  await server.start();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // REST endpoint example
  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'Server is healthy' });
  });

  // GraphQL endpoint with context
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async ({ req }: { req: express.Request }): Promise<Context> => {
        return {
          user: (req as any).user,
          req
        };
      }
    })
  );

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
};

startServer();

