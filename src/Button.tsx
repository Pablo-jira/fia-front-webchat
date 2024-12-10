import React, { useState } from "react";
import "./App.css";

const Button: React.FC = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => prevCount - 1);
  const reset = () => setCount(0);

  return (
    <div className="p-4 border rounded shadow-md max-w-sm mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4">Contador</h1>
      <p className="text-lg mb-4">Cuenta actual: {count}</p>
      <div className="flex justify-center space-x-2">
        <button
          onClick={increment}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Incrementar
        </button>
        <button
          onClick={decrement}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Decrementar
        </button>
        <button
          onClick={reset}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
};

export default Button;
