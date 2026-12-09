import { useState } from "react";
import "./App.css";
import { Timer } from "./Timer";

function App() {
  return (
    <>
      <Timer label={"Cooking"} duration={5000} />
    </>
  );
}

export default App;
