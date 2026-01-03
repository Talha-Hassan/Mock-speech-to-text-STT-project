// audio socket

import type { Translation } from "../types/translation";
import { socket } from "./connection";


export const audioEmit = (blob : Blob)=>{
    socket.emit("audio-emit" , blob)
}
export const onTranscription = (cb : (data : Translation) => void) =>{
    console.log("Setting up transcription listener");
    socket.on("audio-response", cb);
}
export const offTranscription = () =>{
    socket.off("audio-response");
}