import { Billboard as Billboardtype } from "@/type";

interface BillboardProps{
    data : Billboardtype
}
export default function Billboard({data}:BillboardProps){
    return(
        <div className="p-4 sm:p-6 lg:p-8 rounded-xl overflow-hidden">
            <div className="rounded-xl relative w-full aspect-video sm:aspect-[2.4/1] max-h-[60vh] overflow-hidden bg-cover bg-center"
            style={{backgroundImage : `url(${data?.imageUrl})`}} >
                <div className="h-full w-full flex flex-col justify-center items-center text-center gap-y-8 bg-black/30">
                    <div className="font-bold text-white text-3xl sm:text-5xl lg:text-6xl sm:max-w-xl max-w-xs">
                        {data.label}
                    </div>
                </div>

            </div>
             
        </div>
    )
}