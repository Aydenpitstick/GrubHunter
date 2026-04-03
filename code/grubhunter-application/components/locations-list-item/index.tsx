import Link from "next/link";
import { LocationType } from "@/mongoose/locations/schema";

interface LocationProps{
    location: LocationType;
}

const LocationItemComponent = (props: LocationProps) =>{
    return(
        <li>
            <Link href={`/location/${props.location.location_id}`}>
                <h2>{props.location.name as string}</h2>
                <p>Cuisine: {props.location.cuisine as string}</p>
                <p>Borough: {props.location.borough as string}</p>
            </Link>
        </li>
    )
}


export default LocationItemComponent