
import {create} from 'zustand'
import { Product } from '@/type'
import { createJSONStorage, persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

interface CartStore{
    items : Product[],
    addItem : (data:Product)=>void;
    removeItem : (id : string)=>void
    removeAll : ()=>void
}

const useCart = create(
    persist<CartStore>((set,get)=>({
        items:[],
        addItem : (data : Product)=>{
            const currentItem = get().items
            const existingitem = currentItem.find((item)=>item.id === data.id);

            if(existingitem){
                return toast("item already in the cart.")
            }

            set({items:[...get().items,data]})
            toast.success('Item added to cart.')
        },

        removeItem : (id :string)=>{
            set({items : [...get().items.filter((item)=>item.id !== id)]});
            toast.success("item removed fomr the cart.")
        },

        removeAll : ()=>set({items : []})
    }),{
        name : "cart-Storage",
        storage : createJSONStorage(()=>localStorage)
    })
)

export default useCart;