'use client'

import { Product } from "@/type";
import Currency from "./ui/currency";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import useCart from "@/hooks/use-cart";

interface InfoProps {
    data: Product;
}

export default function Info({ data }: InfoProps) {
    const cart = useCart();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900">{data.name}</h1>
            <div className="mt-3 flex items-end justify-between">
                <div className="text-2xl text-gray-900">
                    <Currency value={data.price} />
                </div>
            </div>
            <hr className="my-4" />
            <div className="flex flex-col gap-y-6">
                <div className="flex items-center gap-x-4">
                    <h3 className="font-semibold text-black">Size:</h3>
                    <div>{data?.size?.name}</div>
                </div>
                <div className="flex items-center gap-x-4">
                    <h3 className="font-semibold text-black">Color:</h3>
                    <div
                        className="h-6 w-6 rounded-full border border-gray-600"
                        style={{ backgroundColor: data?.color?.value }}
                    />
                </div>
            </div>
            <div className="mt-10 flex items-center gap-x-3">
                <Button
                    onClick={() => cart.addItem(data)}
                    size="lg"
                    className="h-12 w-full sm:w-auto rounded-full px-8 gap-x-2 text-base font-semibold shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
                >
                    <ShoppingCart className="size-5" />
                    Add To Cart
                </Button>
            </div>
        </div>
    );
}