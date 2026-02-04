import { useState } from "react";
function App(){
  const [count, setCount] = useState(0);
  return (
    // <div style={{textAlign: "center" , marginTop: "100px"}}>
    <div style={{
      textAlign: "center",
      marginTop: "100px",
      backgroundColor: "rgb(232,188,253)",
      color: "black",
      height: "100vh",
      paddingTop: "100px",
    }}>
      <h1>Ai Developer Dashboard </h1>
      <h2>Count: {count} </h2>
      {/* <button onClick={() => setCount (count + 1)}> */}
      <button 
        style={{ 
          padding: "10px 20px", 
          margin: "10px"
        }}
        onClick={()=> setCount(count+1)}
        >
        Increment
      </button>
      <button onClick={() => setCount (count - 1 )} style={{ marginLeft: "10px"}}>
        Decrement
      </button>
      <button onClick={() => setCount(0)} style={{marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default App;
