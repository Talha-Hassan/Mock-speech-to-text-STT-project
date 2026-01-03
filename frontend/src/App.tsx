import './App.css'
import { useAudoioController } from './hooks/audioController';
import { useTranscription } from './hooks/transciprt';

function App() {
  const {start, stop , isRecording , audioUrl} = useAudoioController();
  const script = useTranscription(isRecording)

  console.log("script" , script);

  return (
    <>

      <div className="card">
        <button onClick={() => isRecording ? stop() : start()}>
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
      <div className="card">
        {audioUrl && <audio controls src={audioUrl}></audio>}
      </div>
      <div className="card">
        {script.map((item => item)).join(" ")}
      </div>

    </>
  )
}

export default App
