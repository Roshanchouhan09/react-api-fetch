import React from "react";
import Axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [generatedExcuse, setGeneratedExcuse] = useState("");

  const fetchExcuse = (excuse) => {
    Axios.get(`https://excuser-three.vercel.app/v1/excuse/${excuse}`).then(
      (response) => {
        setGeneratedExcuse(response.data[0].excuse);
      },
    );
  };
  return (
    <div className="App">
      <h1>Excuse Generator</h1>
      <button onClick={() => fetchExcuse("family")}>
        Generate Family Excuse
      </button>
      {/* <button onClick={() => fetchExcuse("office")}>
        Generate Office Excuse
      </button>
      <button onClick={() => fetchExcuse("children")}>
        Generate Children Excuse
      </button> */}
      <p>{generatedExcuse}</p>
    </div>
  );
}

export default App;
