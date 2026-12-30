'use client'

import { ShoppingBag } from "lucide-react"
import { Button } from "./ui/button"
import { useEffect, useState } from "react"
import useCart from "@/hooks/use-cart";
import { useRouter } from "next/navigation";

export default function NavbarActions(){

    const [isMounted, setIsMounted] = useState(false);
    const cart  = useCart();
    const router = useRouter();

    useEffect(()=>{
        setIsMounted(true);
    },[]);

    if(!isMounted){
        return null;
    }

    
    
    return(
        <div className="ml-auto items-center gap-x-4">
            <Button onClick={()=>router.push("/cart")} className='flex items-center rounded-full'>
                <ShoppingBag size={20} color="white"/>
                <span className="ml-1 text-sm font-medium text-white">
                    {cart.items.length}
                </span>
            </Button>
        </div>
    )
}