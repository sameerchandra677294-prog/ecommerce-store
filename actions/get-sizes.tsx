import { Size } from "@/type";
import { cacheLife } from "next/cache";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/sizes`;

export default async function getSizes(): Promise<Size[]> {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(URL);

    return res.json();

}