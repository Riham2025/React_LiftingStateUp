
import { useState } from "react";
import "./Child.css";

function Child({ onSendData }) {
  const [inputValue, setInputValue] = useState("");

 
  

  return (
    <div className="childBox">
      <input
        type="text"
        placeholder="..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button onClick={()=> onSendData(inputValue)}>Send</button>
    </div>
  );
}

export default Child;

