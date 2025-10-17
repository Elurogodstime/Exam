import React from 'react'
import { useState } from 'react';

export const Question = () => {

      const questions = [
    {
      question: "1. What is the capital of France?",
      options: ["Paris", "London", "Rome", "Berlin"],
      answer: "Paris",
    },
    {
      question: "2. What is 5 + 3?",
      options: ["5", "8", "10", "15"],
      answer: "8",
    },

    {
      question: "3. What color is the sky?",
      options: ["Blue", "Green", "Red", "Yellow"],
      answer: "Blue",
    },


    
  ];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleNext() {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected("");
    } else {
      setFinished(true);
    }
  }

  
    
    
  
  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-900 text-white">
      {!finished ? (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-md transition-all duration-500">
          <h2 className="text-lg font-semibold mb-4">{questions[current].question}</h2>

          <div className="flex flex-col gap-2">
            {questions[current].options.map((option) => (
              <label key={option} className="cursor-pointer">
                <input
                  type="radio"
                  name="option"
                  value={option}
                  checked={selected === option}
                  onChange={(e) => setSelected(e.target.value)}
                  className="mr-2"
                />
                {option}
              </label>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!selected}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50"
          >
            {current + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      ) : (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Quiz Completed 🎉</h2>
          <p className="text-lg">Your score: {score} / {questions.length}</p>
        </div>
      )}
    </div>
    
    
    
    
    
    
    
    
    
    </>
  )
}

