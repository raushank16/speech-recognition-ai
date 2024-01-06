import React, { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import './App.css'

const App = () => {
  const [message, setMessage] = useState('')

  const commands = [
    {
      command: 'clear',
      callback:({resetTranscript}) => resetTranscript()
    },
    {
      command: 'open *',
      callback:(site) => {
        window.open('http://'+site)
      }
    },
    {
      command:'change background colour to *',
      callback:(color) => {
        document.body.style.background = color
      }
    },
    {
      command:'change font colour to *',
      callback:(color) => {
        document.body.style.color = color
      }
    },
    {
      command: 'I would like to order *',
      callback: (food) => setMessage(`Your order is for: ${food}`)
    },
    {
      command: 'My top colours are * and *',
      callback: (colour1, colour2) => setMessage(`1: ${colour1}, 2: ${colour2}`)
    },
    {
      command: 'clear message',
      callback: () => setMessage(``)
    },
  ]



  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition({commands});

  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }




  return (
    <div>
      <p>Microphone: {listening ? 'on' : 'off'}</p>
      Try Commands:
      <p>1. My top colours are (colour name1) and (colour name2) Ex: yellow, green</p>
      <p>2. I would like to order (your order name) Ex: samosa, pizza</p>
      <p>3. change background colour to (colour name) Ex: pink, blue</p>
      <p>4. change font colour to (colour name) Ex: pink, blue</p>
      <p>5. open (website name) Ex: google.com, facebook.com</p>
      <p>6. clear message - to clear message</p>
      <p>7. clear - to clear commands</p>
      {/* <button onClick={SpeechRecognition.startListening}>Start</button> */}
      <button className='btn btn1' onClick={SpeechRecognition.startListening({continuous:true, language:'en-US'})}>Start</button>
      <button className='btn btn2' onClick={SpeechRecognition.stopListening}>Stop</button>
      <button className='btn btn3' onClick={resetTranscript}>Clear</button>
      <p>{transcript}</p>

      <div>{message}</div>
    </div>
  );
};
export default App;