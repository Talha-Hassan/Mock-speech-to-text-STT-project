import { useRef, useState } from "react";
import AudioRecorder from "../class/audioRecorder";


export const useAudoioController = () => {
    const audioRef = useRef<AudioRecorder | null>(null)
    const [isRecording, setIsRecording] = useState(false);
    const [audio , setAudio] = useState< string | null>(null);


    const start = async () => {
        setAudio(null);
        audioRef.current = new AudioRecorder((url)=> {setAudio(url)});
        await audioRef.current.startRecording();
        setIsRecording(true);
        console.log("start audio controller");
    }
    const stop = async () => {
        await audioRef.current?.stopRecording();
        setIsRecording(false);
        console.log("stop audio controller");
    }

    return {start, stop, isRecording , audioUrl : audio};

}