import { Color } from "@/type";
import { cacheLife } from "next/cache";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/colors`;

export default async function getColors(): Promise<Color[]> {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(URL);

    return res.json();

}