import { Category } from "@/type";
import { cacheLife } from "next/cache";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`;

export default async function getcategories(): Promise<Category[]> {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(URL);

    return res.json();

}