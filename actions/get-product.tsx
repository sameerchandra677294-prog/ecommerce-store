import { Product } from "@/type";
import { cacheLife } from "next/cache";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/products`;

export default async function getProduct(id : String): Promise<Product> {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(`${URL}/${id}`);

    return res.json();

}