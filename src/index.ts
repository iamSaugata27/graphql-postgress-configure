import express, { Request, Response } from 'express';
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5';
import { baseTypeDefs } from './schemas/base.schema.js';
import { createUserResolver } from './resolvers/createusers.resolver.js';
import { createUserTypeDefs } from './schemas/createusers.scema.js';
import { getUserTypeDefs } from './schemas/getusers.scema.js';
import { getUserResolver } from './resolvers/getusers.resolver.js';
import { UserService } from './services/user.service.js';


const app = express();
const port = process.env.PORT || 8000;
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Server up and running!' });
})

app.listen(port, () => console.info(`App listening on port ${port}`));

const initializeGraphQLServer = async () => {
    const gqlServer = new ApolloServer({
        typeDefs: [baseTypeDefs, createUserTypeDefs, getUserTypeDefs],
        resolvers: [createUserResolver, getUserResolver]
    });
    await gqlServer.start();
    app.use('/graphql', expressMiddleware(gqlServer, {
        context: async ({ req }) => {
            const token = req.headers.authorization;
            try {
                const user = token && UserService.decodeJWTToken(token);
                return { user };
            }
            catch (ex) {
                return {};
            }
        }
    }));
}

initializeGraphQLServer();