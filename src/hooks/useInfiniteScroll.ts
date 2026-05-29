import { useEffect,useRef } from "react";

interface Props{
    onIntersect:()=>void;
    enabled:boolean;
}

export default function useInfiniteScroll({
    onIntersect,
    enabled,
}:Props){
    const bottomRef=useRef<HTMLDivElement | null>(null);
    useEffect(()=>{
        if(!enabled) return;
        
        const observer=new IntersectionObserver(
            (entries)=>{
                if(entries[0].isIntersecting){
                    onIntersect();
                }
            },
            {
                threshold:1,
            }
        );

        const current=bottomRef.current;
        if(current){
            observer.observe(current);
        }

        return ()=>{
            if(current){
                observer.disconnect();
            }
        };
    },[enabled,onIntersect]);

    return bottomRef;
}