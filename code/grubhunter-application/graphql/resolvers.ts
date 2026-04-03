import { QueryResolver } from "./locations/queries.gql";
import { MutationResolver } from "./locations/mutations.gql";

export const resolvers = {
    Query: {
        ...QueryResolver
    },
    Mutation: {
        ...MutationResolver
    },
};