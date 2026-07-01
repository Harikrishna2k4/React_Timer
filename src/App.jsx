import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [hours, setHours] = useState(0);
  const intervalref = useRef(null);

  function handleReset(){
    clearInterval(intervalref.current);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
  }

  function handleStop(){
    clearInterval(intervalref.current);
  }

  function handleStart(){
    clearInterval(intervalref.current);
    intervalref.current = setInterval(
      () => {
        setSeconds((s)=>{
          if(s >=59){
            setMinutes((m)=>{
              if(m >= 59){
                setHours((h)=>h+1);
                return 0;
              }
              return m + 1;
            });
            return 0;
          }
          return s+1;
        });
    }, 1000
    )
  }
  
  function frontzero(number){
    if(number<10){
        return "0" + number;
    } else {
        return number;
    }
  }

  function timeformat(){
    return `${frontzero(hours)}:${frontzero(minutes)}:${frontzero(seconds)}`
  }  
  return (
    <div className='container'>
        <h2>Timer</h2>
        <span className='time'>{timeformat()}</span>
        <div className='buttons'>
          <button className='start' onClick={handleStart}>Start</button>
          <button className='stop' onClick={handleStop}>Stop</button>
          <button className='reset' onClick={handleReset}>Reset</button>
        </div>
    </div>
  )
}

export default App
