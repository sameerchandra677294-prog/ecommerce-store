'use client'

import { ShoppingBag } from "lucide-react"
import { Button } from "./ui/button"
import { useEffect, useState } from "react"

export default function NavbarActions(){

    const [isMounted, setIsMounted] = useState(false);

    useEffect(()=>{
        setIsMounted(true);
    },[]);

    if(!isMounted){
        return null;
    }
    
    return(
        <div className="ml-auto items-center gap-x-4">
            <Button className='flex items-center rounded-full'>
                <ShoppingBag size={20} color="white"/>
                <span className="ml-1 text-sm font-medium text-white">
                    0
                </span>
            </Button>
        </div>
    )
}