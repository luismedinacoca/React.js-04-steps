import { useState } from "react";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  const [step, setStep] = useState(1);
  const [test] = useState({name: "Luiggie"});
  const handlePrevious = () => {
    if(step > 1) setStep(step - 1);
  }
  const handleNext = () => {
    if(step < 3) setStep(step + 1);

    // BAD PRACTICE:
    test.name = "Bruno";
  }

  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step>=1 ? 'active' : ''}`}>1</div>
        <div className={`${step>=2 ? 'active' : ''}`}>2</div>
        <div className={`${step>=3 ? 'active' : ''}`}>3</div>
      </div>

      <p className="message">
        Step: {step}: {messages[step - 1]} <br />
        💥 {test.name}
      </p>

      <div className="buttons">
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handlePrevious}>Previous</button>
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}

export default App
