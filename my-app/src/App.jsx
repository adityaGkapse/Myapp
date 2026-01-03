import { useState } from "react";
import "./App.css";

function App() {
  let [Counter, setCounter] = useState(0);
  let [showMessage, setshowMessage] = useState(false);

  const Addvalue = () => {
    if (Counter >= 20) {
      return;
    }
    setCounter(Counter + 1);
    setshowMessage(false);
  };

  const RemoveValue = () => {
    if (Counter <= 0) {
      setshowMessage(true);
      return;
    }

    const newCounter = Counter - 1;
    setCounter(newCounter);

    if (newCounter > 0) {
      setshowMessage(false);
    }

  }

  return (
    <>
      <h1>Chai aur react | Aditya react project</h1>
      <h2>Counter Value : {Counter}</h2>

      <button onClick={Addvalue} style={{margin: 10}}>Add value</button>
      <button onClick={RemoveValue} style={{margin: 10}}>Remove value</button>
      {showMessage && (
        <h3>Counter value is already 0</h3>
      )}
    </>
  );
}

export default App;
