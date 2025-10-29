import { useEffect, useState } from "react";
import "./App.css";
import Line from "./Line.jsx";

const API_URL = "https://words.dev-apis.com/word-of-the-day?random=1";

function App() {


  const [solution, setSolution] = useState("");
  const [guesses, setGuesses] = useState(Array(6).fill(null));
  const [currentGuess, setCurrentGuess] = useState("");

  console.log({solution});


  const ResetGame = async() => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setSolution(data.word);
    setGuesses(Array(6).fill(null));
    setCurrentGuess("");

  }

  

  // validation is done from the api 
  async function validateWord(word) {
    const response = await fetch("https://words.dev-apis.com/validate-word", {
      method: "POST",
      body: JSON.stringify({ word }),
    });
    const data = await response.json();
    return data.validWord;
  }


  // CHeckking if whatevr u typed makes sense
  useEffect(() => {
    const handleType = async (event) => {
      const key = event.key.toLowerCase();

      if (key === "enter") {
        if (currentGuess.length === 5) {
          const isValid = await validateWord(currentGuess);
          if (!isValid) {
            alert("Not a valid word!");
            return;
          }

          setGuesses((prevGuesses) => {
            const next = [...prevGuesses];
            const idx = next.findIndex((g) => g === null);
            if (idx !== -1) next[idx] = currentGuess;
            return next;
          });

          setCurrentGuess("");
        }
      } else if (key === "backspace") {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (/^[a-z]$/.test(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    };

    window.addEventListener("keydown", handleType);
    return () => window.removeEventListener("keydown", handleType);
  }, [currentGuess]);


  /// Fetch random word
  useEffect(() => {
    const fetchWord = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setSolution(data.word);
      } catch (error) {
        console.error("Failed to fetch word:", error);
      }
    };
    fetchWord();
  }, []);

// guess= {i == guesses.findIndex((g) => g === null ) ? (CHECK WHERE in the array of guess g is emtpy) so that is 
  return (
    <div className="lines-container">
      {guesses.map((guess, i) => (
        <Line 
        key={i} 
        guess={i === guesses.findIndex((g) => g === null) ? currentGuess : guess ?? ""} 
        solution={solution} 
        isSubmitted={guess !== null}
        onWin={ResetGame}
        />
      ))}
    
      
    </div>
  );
}

export default App;
