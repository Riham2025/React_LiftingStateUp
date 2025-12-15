
import { useState } from "react";
import "./App.css";
import Child from "./component/child/child";




function App() {
 
  const [childData, setChildData] = useState("");


 
  

  return (
    <div className="parent">
      <h1>Data from child : {childData}</h1>

      
      <Child onSendData={setChildData} />
    </div>
  );
}

export default App;
