import { Category } from "@/type";
import { cacheLife } from "next/cache";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`;

export default async function getCategory(id : String): Promise<Category> {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(`${URL}/${id}`);

    return res.json();

}