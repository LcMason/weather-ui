import { z } from "zod";
import type { AxiosStatic } from "axios";

const locationInfoSchema = z.object({
    lat: z.string(),
    lon: z.string(),
    display_name: z.string(),
});

export type LocationInfo = z.infer<typeof locationInfoSchema>


export async function fetchLocationData(
    axios: AxiosStatic,
    apiUrl: string,
    locationName: string,
): Promise<LocationInfo> {
    // const GEOCODE_API_= "https://geocode.maps.co/search?q=LOCATIONNAME";
    const apiKey = process.env.GEOCODE_API_KEY; 
    if (apiKey === undefined) {
        throw new Error("Missing GEOCODE_API_KEY env var");
    }
    const options = {
        method: "GET",
        url: apiUrl,
        params: {
            q: locationName,
            api_key: apiKey,
        }
    };
    const response = await axios.request(options);

    if (response.status === 200) {
        try {
            return locationInfoSchema.parse(response.data[0]);
        } catch (err) {
            console.log(err)
        }
            throw new Error (`Unable to find location information for ${locationName}`)

    } else {
        throw new Error ("Failed to fetch Location data")
    }
}