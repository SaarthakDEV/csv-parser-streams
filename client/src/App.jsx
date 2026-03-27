import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [data, setData] = useState(null);

  const handleRequest = async () => {
    const response = await fetch("http://localhost:8080");
    console.log(response.body)
    const reader = response.body.getReader();
    const decorder = new TextDecoder

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      // console.log("chunk received", value.toString());
      const chunkText = decorder.decode(value, { stream: true });
      console.log(chunkText)
    }
  };

  return (
    <>
      <button onClick={handleRequest}>Request data</button>
      <div>{JSON.stringify(data)}</div>
    </>
  );
}

export default App;
