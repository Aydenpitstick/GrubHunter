import { findAllLocations, findLocationsById, onUserWishlist } from "@/mongoose/locations/services";
import gql from "graphql-tag";

export const QueryTypeDefs = gql`
    type Query{
        allLocations: [Location!]!

        locationsById(location_ids: [String!]!): [Location!]!
        
        onUserWishlist(user_id: String!): [Location!]!
}`;

export const QueryResolver = {
        allLocations: async() =>{
            const locations = await findAllLocations();
            console.log("All locations", locations.length);
            return locations;
        },

        locationsById: async(_: {}, { location_ids }: {location_ids: string[]}) =>{
            return await findLocationsById(location_ids);
        },

        onUserWishlist: async (_: {}, { user_id }: { user_id: string }) => {
            return await onUserWishlist(user_id);
        },
    };