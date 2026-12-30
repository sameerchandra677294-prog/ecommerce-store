'use client'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


import { Product } from "@/type"
import Image from "next/image"
import IconButton from "./ui/icon-button"
import { Expand, ShoppingCart } from "lucide-react"
import { Separator } from "./ui/separator"
import Currency from "./ui/currency"
import { useRouter } from "next/navigation"
import usePreviewModal from "@/hooks/use-preview-modal"
import { MouseEventHandler } from "react"
import useCart from "@/hooks/use-cart"


interface ProductCardProps {
    data: Product
}
export default function ProductCard({ data }: ProductCardProps) {

    const previewModal = usePreviewModal();

    const cart = useCart();

    const router = useRouter();

    const handleClick = ()=>{
        router.push(`/product/${data?.id}`);
    }

    const imageUrl = data.image?.[0]?.url

    const onPreview: MouseEventHandler<HTMLButtonElement> = (event)=>{
        event.stopPropagation();

        previewModal.onOpen(data)
    }

    const onAddToCart : MouseEventHandler<HTMLButtonElement> = (event)=>{
        event.stopPropagation()

        cart.addItem(data)
    }

     

    return (
        <Card onClick={handleClick} className="group cursor-pointer gap-3">
            <CardContent>
                < div className="relative aspect-square rounded-xl bg-muted overflow-hidden">

                    < Image
                        src={imageUrl}
                        alt={data.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-top group-hover:scale-105 transition"
                    />
                    < div className="absolute inset-x-0 bottom-5 z-10 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition">
                        < div className="flex gap-x-6 justify-center">
                            < IconButton
                                onClick={onPreview}
                                icon={< Expand size={20} className="text-gray-600" />}
                            />
                            < IconButton
                                onClick={onAddToCart}
                                icon={< ShoppingCart size={20} className="text-gray-600" />}
                            />
                        </div>
                    </div>
                </div>
                <Separator className="my-4" />

                <CardHeader>
                    <CardAction>
                        {data?.isFeatured && <Badge variant="secondary">Featured</Badge> }
                        
                    </CardAction>
                    <CardTitle>{data.name}</CardTitle>
                    <CardDescription>
                        {data.category?.name}
                    </CardDescription>
                    <CardDescription >
                        <Currency value={data?.price} />
                    </CardDescription>
                </CardHeader>

            </CardContent>


        </Card>
    )
}