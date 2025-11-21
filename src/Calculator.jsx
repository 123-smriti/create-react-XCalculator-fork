import React, { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");

  const append = (value) => {
  
    setExpr((prev) => prev + value);
    
  };

  const clearAll = () => {
    setExpr("");
    setResult("");
  };

  const evaluateExpr = () => {
    if (expr.trim() === "") {
      setResult("Error");
      return;
    }
    try {
      const value = Function(`"use strict"; return (${expr})`)();
      setResult(String(value));
    } catch (err) {
      setResult("Error");
    }
  };

  return (
    <div className="calc-wrapper">
      <h1 className="calc-title">React Calculator</h1>
      <input
        className="calc-input"
        type="text"
        value={expr}
        readOnly
        aria-label="calculator-input"
      />

      {/* 16 buttons required (10 digits + 4 operators + = + C = 16) */}
      <div className="buttons-grid">
        <button onClick={() => append("7")}>7</button>
        <button onClick={() => append("8")}>8</button>
        <button onClick={() => append("9")}>9</button>
        <button onClick={() => append("+")}>+</button>

        <button onClick={() => append("4")}>4</button>
        <button onClick={() => append("5")}>5</button>
        <button onClick={() => append("6")}>6</button>
        <button onClick={() => append("-")}>-</button>

        <button onClick={() => append("1")}>1</button>
        <button onClick={() => append("2")}>2</button>
        <button onClick={() => append("3")}>3</button>
        <button onClick={() => append("*")}>*</button>

        <button onClick={clearAll}>C</button>
        <button onClick={() => append("0")}>0</button>
        <button onClick={evaluateExpr}>=</button>
        <button onClick={() => append("/")}>/</button>
      </div>

      {/* single div for result display as required */}
      <div id="result" className="result-display">
        {result}
      </div>
    </div>
  );
}
