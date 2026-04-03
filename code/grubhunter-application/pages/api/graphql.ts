import { ApolloServer, BaseContext } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { NextApiHandler, NextApiRequest, NextApiResponse } from "next";
import { typeDefs } from "@/graphql/schema";
import { resolvers } from "@/graphql/resolvers";
import dbConnect from "@/middleware/db-connect";

const Server = new ApolloServer<BaseContext>({
  typeDefs,
  resolvers,
});

const handler = startServerAndCreateNextHandler<NextApiRequest>(Server, {
  context: async (req, res) => {
    await dbConnect();
    return { token: {} };
  },
});

const allowCors =
  (fn: NextApiHandler) => async (req: NextApiRequest, res: NextApiResponse) => {
    res.setHeader("Allow", "POST");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    if (req.method === "OPTIONS") {
      res.status(200).end();
    }
    return await fn(req, res);
  };

export default allowCors(handler);
