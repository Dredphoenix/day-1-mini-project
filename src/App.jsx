import { useState,useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [balance,setBalance]=useState(0);
  
useEffect(() => {
  const saved = localStorage.getItem("count");
  if (saved !== null) {
    setCount(Number(saved));
  }
}, []);

useEffect(()=>{
  localStorage.setItem("count",count)
},[count])

const increment = () => setCount(prev => prev + 1);
const decrement = () => setCount(prev => prev - 1);
const reset = () => setCount(0);

  return (
    <div
      className={
        isDark
          ? "min-h-screen bg-gray-900 text-white"
          : "min-h-screen bg-gray-100 text-black"
      }
    >
      {/* HEADER */}
      <header
        className={
          isDark
            ? "p-4 bg-gray-800 shadow-lg"
            : "p-4 bg-white shadow-lg"
        }
      >
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl md:text-3xl font-semibold tracking-tight">
            Day-1 React Counter App
          </h1>

          <button
            className={
              isDark
                ? "px-3 py-1 border rounded-md text-sm font-medium hover:bg-gray-700 transition"
                : "px-3 py-1 border rounded-md text-sm font-medium hover:bg-gray-200 transition"
            }
            onClick={() => setIsDark(!isDark)}
          >
            Toggle Theme
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex justify-center items-center px-4 py-20">
        <div
          className={
            isDark
              ? "p-6 bg-gray-800 shadow-lg w-80 rounded-lg"
              : "p-6 bg-white shadow-lg w-80 rounded-lg"
          }
        >
          <div
            className={
              isDark
                ? "text-center border border-gray-600 rounded-lg text-3xl font-bold py-4 bg-gray-700"
                : "text-center border rounded-lg text-3xl font-bold py-4 bg-gray-50 text-black"
            }
          >
            {count}
          </div>

          <div className="mt-6 gap-6 flex justify-between">
            <button
              className="flex-1 bg-green-600 py-2 rounded-md font-semibold text-white hover:bg-green-500 transition"
               onClick={increment}
            >
              Inc
            </button>

            <button
              className="flex-1 bg-blue-600 py-2 rounded-md font-semibold text-white hover:bg-blue-500 transition"
              onClick={reset}
            >
              Reset
            </button>

            <button
              className="flex-1 bg-red-600 py-2 rounded-md font-semibold text-white hover:bg-red-500 transition"
              onClick={decrement}
            >
              Dec
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
