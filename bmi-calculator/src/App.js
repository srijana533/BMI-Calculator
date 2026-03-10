import React, { useState } from 'react';
import './App.css';

function App() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [showResult, setShowResult] = useState(false);

  const calculateBMI = () => {
    const heightInMeters = parseFloat(height) / 100;
    if (heightInMeters <= 0 || !weight) {
      alert('Please enter valid height and weight');
      return;
    }
    
    const bmiValue = (parseFloat(weight) / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);
    
    // Determine BMI category
    if (bmiValue < 18.5) setCategory('Underweight');
    else if (bmiValue < 25) setCategory('Normal');
    else if (bmiValue < 30) setCategory('Overweight');
    else setCategory('Obese');
    
    setShowResult(true);
  };

  const resetForm = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
    setShowResult(false);
  };

  return (
    <div className="app">
      <div className="calculator">
        <h1>BMI Calculator</h1>
        
        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height"
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight"
          />
        </div>

        <div className="buttons">
          <button className="calculate-btn" onClick={calculateBMI}>
            Calculate BMI
          </button>
          <button className="reset-btn" onClick={resetForm}>
            Reset
          </button>
        </div>

        {showResult && bmi && (
          <div className="result">
            <h2>Your BMI: <span>{bmi}</span></h2>
            <p>Category: <strong>{category}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

