import { updateWishlist } from "@/mongoose/locations/services";
import gql from "graphql-tag";

export const MutationTypeDefs = gql`
    input WishlistInput{
        user_id: String!
        location_id: String!
    }
    type Mutation{
        addWishlist(input: WishlistInput!): Location

        removeWishlist(input: WishlistInput!): Location
    
}`;

interface WishlistInput{
    user_id: string;
    location_id: string;
}

export const MutationResolver ={
        addWishlist: async (_: {}, { input }: { input: WishlistInput }) => {
            return await updateWishlist(input.location_id, input.user_id, 'add');
        },

        removeWishlist: async (_: {}, { input }: { input: WishlistInput }) => {
            return await updateWishlist(input.location_id, input.user_id, 'remove');
        },
    };