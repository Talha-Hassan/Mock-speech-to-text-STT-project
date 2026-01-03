import { useEffect, useState } from "react";
import type { Translation } from "../types/translation";
import { offTranscription, onTranscription } from "../socket/audioSocket";


export const useTranscription = (flag : boolean) => {
    const [text , setText] = useState<Translation[]>([]);


    useEffect(()=>{
        onTranscription((data)=>{
            setText((prev) => [...prev , data]);
        })
        return () => {offTranscription()}
    },[])

    useEffect(()=>{
       if(flag){
        setText([]);
       }
    },[flag])

    return text;
}