'use client'


import PreviewModal from "@/components/preview-modal";
import { useEffect, useState } from "react";

export default function ModalProviders(){

    const [isMounted, setIsMounted] = useState(false);

    useEffect(()=>{
        setIsMounted(true)
    },[])
    return(
        <>
            <PreviewModal/>
        </>
    )
}