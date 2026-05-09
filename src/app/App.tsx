import { useState, useEffect } from "react";
import HomeScreen from "./components/HomeScreen";
import QuestionScreen from "./components/QuestionScreen";
import ResultScreen from "./components/ResultScreen";

type GameState = "home" | "playing" | "result";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    question: "¿Cuál es la forma correcta de declarar una variable en JavaScript?",
    options: [
      "variable x = 5;",
      "let x = 5;",
      "int x = 5;",
      "declare x = 5;"
    ],
    correctAnswer: 1
  },
  {
    question: "¿Qué estructura de control se usa para ejecutar código mientras una condición sea verdadera?",
    options: [
      "if",
      "switch",
      "while",
      "function"
    ],
    correctAnswer: 2
  },
  {
    question: "¿Cuál es el resultado de: 5 + '5' en JavaScript?",
    options: [
      "10",
      "55",
      "Error",
      "undefined"
    ],
    correctAnswer: 1
  },
  {
    question: "¿Qué palabra clave se usa para declarar una función en JavaScript?",
    options: [
      "def",
      "func",
      "function",
      "method"
    ],
    correctAnswer: 2
  },
  {
    question: "¿Cuál operador se usa para verificar igualdad estricta (tipo y valor)?",
    options: [
      "=",
      "==",
      "===",
      "!="
    ],
    correctAnswer: 2
  },
  {
    question: "¿Qué estructura se usa para iterar sobre los elementos de un array?",
    options: [
      "if-else",
      "switch",
      "for",
      "while-do"
    ],
    correctAnswer: 2
  },
  {
    question: "¿Cuál es el valor predeterminado de una variable declarada pero no inicializada?",
    options: [
      "null",
      "0",
      "undefined",
      "false"
    ],
    correctAnswer: 2
  },
  {
    question: "¿Qué estructura de control permite ejecutar diferentes bloques según un valor?",
    options: [
      "for",
      "while",
      "switch",
      "do-while"
    ],
    correctAnswer: 2
  },
  {
    question: "¿Cuál es la sintaxis correcta para un condicional if-else?",
    options: [
      "if (x > 5) then { } else { }",
      "if x > 5 { } else { }",
      "if (x > 5) { } else { }",
      "if [x > 5] { } else { }"
    ],
    correctAnswer: 2
  },
  {
    question: "¿Qué palabra clave se usa para devolver un valor desde una función?",
    options: [
      "give",
      "return",
      "send",
      "output"
    ],
    correctAnswer: 1
  }
];

export default function App() {
  const [gameState, setGameState] = useState<GameState>("home");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const startGame = () => {
    setGameState("playing");
    setCurrentLevel(0);
    setLives(3);
    setScore(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const correct = answerIndex === questions[currentLevel].correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 10);
    } else {
      setLives(lives - 1);
    }
  };

  useEffect(() => {
    if (selectedAnswer !== null) {
      const timer = setTimeout(() => {
        if (lives === 0 || (isCorrect && currentLevel === questions.length - 1)) {
          setGameState("result");
        } else if (isCorrect || lives > 0) {
          setCurrentLevel(currentLevel + 1);
          setSelectedAnswer(null);
          setIsCorrect(null);
        }
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [selectedAnswer, isCorrect, lives, currentLevel]);

  const playAgain = () => {
    startGame();
  };

  return (
    <div className="size-full">
      {gameState === "home" && <HomeScreen onStart={startGame} />}

      {gameState === "playing" && (
        <QuestionScreen
          level={currentLevel + 1}
          question={questions[currentLevel]}
          lives={lives}
          score={score}
          onAnswer={handleAnswer}
          selectedAnswer={selectedAnswer}
          isCorrect={isCorrect}
          totalQuestions={questions.length}
        />
      )}

      {gameState === "result" && (
        <ResultScreen
          isVictory={currentLevel === questions.length && lives > 0}
          score={score}
          totalQuestions={questions.length}
          onPlayAgain={playAgain}
        />
      )}
    </div>
  );
}