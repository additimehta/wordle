import React from "react";

const WORD_LENGTH = 5;

const Line = ({ guess, solution, isSubmitted}) => {
  const tiles = [];
  let score = 0;

  for (let i = 0; i < WORD_LENGTH; i++) {
    const char = guess[i] || "";
    let colourClass = "tile"; // base class

    if (isSubmitted && solution && char && score < 6)  {
      if (char === solution[i]) {
        colourClass += " correct"; // green
        score++;
      } else if (solution.includes(char)) {
        colourClass += " close"; // yellow
      } else {
        colourClass += " wrong"; // gray
      }
    }

    if(score == 6) {
        alert("YOU WIN!!!!!!")
    }

    tiles.push(
      <div key={i} className={colourClass}>
        {char}
      </div> 
    );
  }

  return <div className="line">{tiles}</div>;
};

export default Line;
