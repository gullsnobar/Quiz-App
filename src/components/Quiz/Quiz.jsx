import React, { useState } from 'react';
import './Quiz.css';

const Quiz = () => {
  const questions = [
    {
      question: "Which device is required for the internet connection?",
      options: ["Modem", "Router", "LAN Cable", "Pen Drive"],
      correct: 0
    },
    {
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
      correct: 0
    },
    {
      question: "Which language is called the web's language?",
      options: ["Python", "Java", "JavaScript", "C++"],
      correct: 2
    },
    {
      question: "What is the main purpose of CSS?",
      options: ["To add functionality", "To style web pages", "To create databases", "To handle server requests"],
      correct: 1
    },
    {
      question: "Which of these is NOT a web browser?",
      options: ["Chrome", "Firefox", "Photoshop", "Safari"],
      correct: 2
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleOptionClick = (optionIndex) => {
    if (!answered) {
      setSelectedOption(optionIndex);
    }
  };

  const handleNext = () => {
    if (selectedOption === null) {
      alert("Please select an answer!");
      return;
    }

    setAnswered(true);
    
    // Check if answer is correct
    if (selectedOption === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    // Show feedback for 1.5 seconds, then move to next question
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setAnswered(false);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return '#10b981'; // emerald-500
    if (percentage >= 60) return '#f59e0b'; // amber-500
    return '#ef4444'; // red-500
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return "Perfect! 🌟";
    if (percentage >= 80) return "Excellent! 🎉";
    if (percentage >= 60) return "Good Job! 👏";
    return "Keep Learning! 📚";
  };

  if (showResult) {
    return (
      <div className="quiz-container">
        <div className="result-card">
          <div className="result-header">
            <div className="result-icon">🏆</div>
            <h1>Quiz Completed!</h1>
            <p className="result-message">{getScoreMessage()}</p>
          </div>
          
          <div className="score-display">
            <div 
              className="score-circle" 
              style={{ 
                borderColor: getScoreColor(),
                boxShadow: `0 0 30px ${getScoreColor()}20`
              }}
            >
              <div className="score-content">
                <span className="score-number" style={{ color: getScoreColor() }}>
                  {score}
                </span>
                <span className="score-total">/ {questions.length}</span>
              </div>
            </div>
            <p className="score-percentage">
              {Math.round((score / questions.length) * 100)}% Correct
            </p>
          </div>

          <div className="result-actions">
            <button className="restart-btn" onClick={resetQuiz}>
    
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div className="quiz-header">
          <h1>
            <span className="quiz-icon"></span>
            Quiz App
          </h1>
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <span className="progress-text">
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>
        </div>

        <div className="question-section">
          <div className="question-number">
            Question {currentQuestion + 1}
          </div>
          <h2 className="question-text">
            {questions[currentQuestion].question}
          </h2>
          
          <div className="options-container">
            {questions[currentQuestion].options.map((option, index) => (
              <div
                key={index}
                className={`option ${
                  selectedOption === index ? 'selected' : ''
                } ${
                  answered && index === questions[currentQuestion].correct 
                    ? 'correct' 
                    : answered && selectedOption === index && index !== questions[currentQuestion].correct
                    ? 'incorrect'
                    : ''
                }`}
                onClick={() => handleOptionClick(index)}
              >
                <div className="option-letter">
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="option-text">{option}</span>
                {answered && index === questions[currentQuestion].correct && (
                  <div className="feedback-icon correct-icon">✓</div>
                )}
                {answered && selectedOption === index && index !== questions[currentQuestion].correct && (
                  <div className="feedback-icon incorrect-icon">✗</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="quiz-footer">
          <div className="score-indicator">
            Score: {score} / {questions.length}
          </div>
          <button 
            className={`next-btn ${selectedOption !== null ? 'active' : ''}`}
            onClick={handleNext}
            disabled={answered}
          >
            {answered ? (
              <span>
                <span className="loading-spinner"></span>
                Processing...
              </span>
            ) : currentQuestion === questions.length - 1 ? (
              <span>
                Finish Quiz
              </span>
            ) : (
              <span>
                Next Question
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;