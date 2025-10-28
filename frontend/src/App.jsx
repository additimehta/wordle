import { useEffect, useState } from "react";
import "./App.css";
import Line from "./Line.jsx";

const API_URL = "https://words.dev-apis.com/word-of-the-day?random=1";

function App() {
  const [solution, setSolution] = useState("");
  const [guesses, setGuesses] = useState(Array(6).fill(null));
  const [currentGuess, setCurrentGuessIndex] = useState('');


   async function validateWord(word) {
    const response = await fetch("https://words.dev-apis.com/validate-word", {
      method: "POST",
      body: JSON.stringify({ word}),

    });

    const data = await response.json();
    return data.validWord;
  }


  useEffect(() => {
    const handleType = (event) => {
      const key = event.key;
  
      if(key == "enter") {
        if(currentGuess.length === 5) {
          const isValid = validateWord(currentGuess);

          if(!isValid) {
            alert("Not a valid word!");
            return;
          }


          setGuesses((prevGuesses) => {
            const next = [...prevGuesses];
            const idx = next.findIndex((g) => g === null);
            if(idx === -1) return next;
          });

          setCurrentGuessIndex("");
        }

      }else if(key === "backspace") {
        setCurrentGuessIndex((prev) => prev.slice(0, -1));
      }else if (/^[a-z]$/.test(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
    };
  
    window.addEventListener("keydown", handleType);
  
    return () => {
      window.removeEventListener("keydown", handleType);
    };

    }
  }, [currentGuess]);
  



  useEffect(() => {
    

    const fetchWord = async () => {

      try {
        const res = await fetch(API_URL);
        if(!res.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await res.json();
        const word = data.word;
        setSolution(word);

      }catch(error) {
        throw new Error("Failed to fetch word: " + error.message);
      }




    }
    fetchWord();
  }, []);



  return (
    <div className="lines-container">

      {guesses.map(guess => {
        return (
          <Line guess={guess ?? ''}/>
        )
      })}


    
    </div>
  );
}

export default App;
