import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';
import { schema } from './graphql/schema.js';
import { authMiddleware } from './middlewares/auth.middleware.js';
import 'dotenv/config';
const app = express();
const PORT = process.env.PORT || 3000;

const server = new ApolloServer({
    schema,
    formatError: (error) => {
        console.error('GraphQL Error:', error);
        return error;
    }
});

const startServer = async () => {
    await server.start();

    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // REST endpoint example
    app.get('/health', (req, res) => {
        res.status(200).json({ status: 'Server is healthy' });
    });

    // GraphQL endpoint with context
    app.use(
        '/graphql',
        expressMiddleware(server, {
            context: async ({ req }) => {
                return {
                    user: req.user,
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
