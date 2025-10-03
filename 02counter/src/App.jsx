import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)

  // let counter = 15;  was not updating counter on UI so we use useState hook

  const increaseValue = () => {
    if (counter >= 20) {
      alert("Counter value cannot be greater than 20");
      return;
    }
    setCounter(counter + 1); // this will update the counter value and re-render the component
  }

  const decreaseValue = () => {
    if (counter <= 0) {
      alert("Counter value cannot be less than 0");
      return;
    }
    setCounter(counter - 1);
  }

  return (
    
    <>
      <h1>Satyam</h1>
      <h2>Counter Value: {counter}</h2>

      <button
      onClick={increaseValue}
      >Increase Value</button>
      <br /><br />

      <button
      onClick={decreaseValue}
      >Decrease Value</button>
    </>
  )
}

export default App
