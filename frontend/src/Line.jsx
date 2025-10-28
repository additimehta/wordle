import React from 'react'


const WORD_LENGTH = 5;
const Line = ({guess}) => {

    const tiles = [];
    // traverse through gues string 
    for(let i = 0; i < WORD_LENGTH; i++) {
        const char = guess[i];
        tiles.push(
            <div key={i} className="tile">
                {char}
            </div>

        )
    }


  return (
    <div>
        <div className="line">
            {tiles}
        </div>
      
    </div>
  )
}

export default Line
