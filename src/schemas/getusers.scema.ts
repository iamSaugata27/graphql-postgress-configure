import { gql } from 'graphql-tag';

export const getUserTypeDefs = gql`
    type User {
        id: ID!,
        firstName: String,
        lastName: String,
        email: String
    }

    extend type Query {
        getUsers : [User]
        getUser(email: String!): User
        getUserToken(email: String!, password: String!): String
        getCurrentLoggedInUser: User
    }
`