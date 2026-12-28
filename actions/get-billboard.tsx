import { Billboard } from "@/type";
import { cacheLife } from "next/cache";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/billboards`;

export default async function getbillboard(id : String): Promise<Billboard> {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(`${URL}/${id}`);

    return res.json();

}