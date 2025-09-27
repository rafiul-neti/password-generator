import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("");
  const [clicked, setClicked] = useState(false);
  const passwordRef = useRef(null);
  useEffect(() => {
    const pass = () => {
      let passcode = "";
      let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (number) str += "0123456789";
      if (character) str += "!@#$%^&*()-_';:`|?.,{}[]()";

      for (let i = 0; i <= length; i++) {
        let char = Math.floor(Math.random() * str.length);
        passcode += str.charAt(char);
      }

      setPassword(passcode);
    };
    pass();
  }, [length, number, character]);

  const copyPassword = () => {
    setClicked(true);
    window.navigator.clipboard.writeText(password);
    setTimeout(() => {
      setClicked(false);
    }, 3000);
  };

  return (
    <div className="bg-gray-900 p-10 text-white text-center">
      <h1 className="font-bold text-3xl my-3">Password Generator</h1>
      <div className="w-[80vw] mx-auto bg-gray-600 p-15">
        <div className="">
          <input
            type="text"
            className="bg-white text-amber-700 p-1.5 outline-none w-[50%] rounded-l-xl"
            placeholder="Password"
            ref={passwordRef}
            value={password}
            readOnly
          />
          <button
            className="bg-sky-600 px-5 py-1 font-semibold text-lg rounded-r-xl cursor-pointer"
            onClick={copyPassword}
          >
            Copy
          </button>
        </div>

        <div className="mt-5 text-base text-amber-950">
          {clicked ? "Password Copied!" : ""}
        </div>

        <div className="my-5 flex justify-center items-center gap-10">
          <div className="space-x-2.5 p-2 text-lg">
            <input
              type="range"
              name=""
              id="length"
              min={8}
              max={25}
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <label>Length: {length}</label>
          </div>

          <div className="space-x-2.5 p-2 text-lg">
            <input
              type="checkbox"
              name=""
              id="numbers"
              defaultChecked={number}
              onChange={() => setNumber((prev) => !prev)}
            />
            <label htmlFor="numbers">Numbers</label>
          </div>

          <div className="space-x-2.5 p-2 text-lg">
            <input
              type="checkbox"
              name=""
              defaultChecked={character}
              id="chars"
              onChange={() => setCharacter((prev) => !prev)}
            />
            <label htmlFor="chars">Special Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
