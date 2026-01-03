import { audioEmit } from "../socket/audioSocket";

class AudioRecorder {
 private blobChucks : BlobPart[] = [];
 private mediaRecorder : MediaRecorder | null = null  ;

 constructor(private url : (url :string)=> void) {}

 public async startRecording() {
    const stream  = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mediaRecorder = new MediaRecorder(stream);
    this.mediaRecorder.start(1000); // 1 second 
    this.mediaRecorder.ondataavailable = (event) => {
        this.blobChucks.push(event.data);
        audioEmit(event.data);
        console.log('Audio data available:', event.data);
    }
    this.mediaRecorder.onstop = () => {
        const url = URL.createObjectURL(new Blob(this.blobChucks, { type: this.mediaRecorder?.mimeType }));
        this.url(url)
        this.blobChucks = []
        console.log('Recording stopped:');
    }
 }

 public async  stopRecording() {
    if (this.mediaRecorder) {
        this.mediaRecorder.stop();
        this.mediaRecorder = null;
    }
 }

}

export default AudioRecorder;