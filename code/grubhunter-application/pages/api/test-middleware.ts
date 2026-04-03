import type { NextApiRequest, NextApiResponse } from "next";
import dbConnect from "middleware/db-connect";
import { findAllLocations } from "mongoose/locations/services";

export default async function handler( req: NextApiRequest, res: NextApiResponse<unknown>) {
    await dbConnect();
    const locations = await findAllLocations();
    res.status(200).json(locations);
}