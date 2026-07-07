import { useEffect, useState } from "react";
import Header from "./Header";
import Button from "./Button";

const colors = ["red", "green", "yellow", "purple"];

function Game() {
  const [level, setLevel] = useState(0);
  const [started, setStarted] = useState(false);

  const [gameSeq, setGameSeq] = useState([]);
  const [userSeq, setUserSeq] = useState([]);

  const [flashColor, setFlashColor] = useState("");
  const [userFlashColor, setUserFlashColor] = useState("");

  useEffect(() => {
    const startGame = () => {
      if (!started) {
        setStarted(true);
        levelUp([]);
      }
    };

    window.addEventListener("keydown", startGame);

    return () => window.removeEventListener("keydown", startGame);
  }, [started]);


    function levelUp(sequence = gameSeq) {
    const randomColor =
      colors[Math.floor(Math.random() * colors.length)];

    const newSeq = [...sequence, randomColor];

    setGameSeq(newSeq);
    setUserSeq([]);
    setLevel(newSeq.length);

    setFlashColor(randomColor);

    setTimeout(() => {
      setFlashColor("");
    }, 300);
  }

    function handleClick(color) {
    if (!started) return;

    setUserFlashColor(color);

    setTimeout(() => {
      setUserFlashColor("");
    }, 300);

    const newUserSeq = [...userSeq, color];

    setUserSeq(newUserSeq);

    checkAnswer(newUserSeq);
  }

    function checkAnswer(newUserSeq) {
    let currentIndex = newUserSeq.length - 1;

    if (newUserSeq[currentIndex] !== gameSeq[currentIndex]) {
      alert(`Game Over! Score : ${level}`);

      setStarted(false);
      setLevel(0);
      setGameSeq([]);
      setUserSeq([]);

      return;
    }

    if (newUserSeq.length === gameSeq.length) {
      setTimeout(() => {
        levelUp(gameSeq);
      }, 1000);
    }
  }

    return (
    <>
      <Header level={level} started={started} />

      <div className="btn-container">
        {colors.map((color) => (
          <Button
            key={color}
            color={color}
            flash={flashColor === color}
            userFlash={userFlashColor === color}
            handleClick={handleClick}
          />
        ))}
      </div>
    </>
  );
}

export default Game;