import { gql } from 'graphql-tag';

export const createUserTypeDefs = gql`
    type Mutation {
        createUser(
            firstName: String!,
            lastName: String!,
            email: String!,
            password: String!,
        ): String
    }
`