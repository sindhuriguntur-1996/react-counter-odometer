import React, { useState } from "react";
import { ArrowPathIcon } from "@heroicons/react/24/solid";
import OdometerNumber from "./Odometer";

export default function App() {

  const [counter, setCounter] = useState(() => getValueFromURL());
  const [spinning, setSpinning] = useState(false);

  function getValueFromURL() {
    const params = new URLSearchParams(window.location.search);
    const value =  params.get("value");
    return value ? Number(value) : 0;
  }

  React.useEffect(() => {
    setValueInURL(counter);
  }, [counter]);

  const setValueInURL = (value: number) =>{
    const params = new URLSearchParams(window.location.search);
    params.set("value", value.toString());
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params.toString()}`
    );
  }

  const incrementCounter = () => {
    if(counter < 1000){
    setCounter(counter + 1);
    }  
  };
  
  const decrementCounter = () => counter > 0 && setCounter(counter - 1);

  const handleReset = () => {
    if (counter === 0) return;
    setCounter(0);
    setSpinning(true);
    setTimeout(() => setSpinning(false), 500);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      
      <div className="w-80 rounded-2xl bg-white shadow-xl p-6 flex flex-col items-center">
        <h2 className="text-lg font-semibold mb-6">My Counter App</h2>

        {/* Counter Row */}
        <div className="flex items-center justify-between w-full mb-6">
          {/* Decrement */}
          <button
            onClick={decrementCounter}
            disabled={counter === 0}
            className={`w-12 h-12 rounded-full transition text-2xl ${
              counter === 0
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            −
          </button>

          {/* Counter Display */}
          <OdometerNumber value={counter} />

          {/* Increment */}
          <button
            onClick={incrementCounter}
            className="w-12 h-12 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition text-2xl"
          >
            +
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          disabled={counter === 0}
          className={`px-6 py-2 rounded-xl flex items-center gap-2 transition shadow-lg ${
            counter === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-purple-500 text-white hover:bg-purple-600"
          }`}
        >
          <ArrowPathIcon
            className={`h-5 w-5 transition-transform ${
              spinning ? "animate-spin" : ""
            }`}
          />
          Reset
        </button>
      </div>
    </div>
  );
}
