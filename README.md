 # 👨🏾‍💻 Section 06: State, Event and Form: Interactive Componenets

## 📚 Lecture 057: Let's Build a Steps Component

### 1. create React project:

```bash
npm create vite@latest 04-steps
react
javascript
npm
```

### 2. Load this React project:

```bash
npm run dev
```

### 3. Clean/delete unnecessary files:

```
04-steps/
├── node_modules/
├── public/
│   ├── vanilla.html
│   └── vite.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

### 4. Import **`index.css`** and **`vanilla.html`**files:

```css
/* 
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
 */

* {
  box-sizing: border-box;
}

body {
  font-family: sans-serif;
  color: #333;
}

.steps {
  width: 600px;
  background-color: #f7f7f7;
  border-radius: 7px;
  padding: 25px 100px;
  margin: 100px auto;
}

.numbers {
  display: flex;
  justify-content: space-between;
}

.numbers > div {
  height: 40px;
  aspect-ratio: 1;
  background-color: #e7e7e7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.numbers .active {
  background-color: #7950f2;
  color: #fff;
}

.message {
  text-align: center;
  font-size: 20px;
  margin: 40px 0;
  font-weight: bold;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.buttons {
  display: flex;
  justify-content: space-between;
}

.buttons button {
  border: none;
  cursor: pointer;
  padding: 10px 15px;
  border-radius: 100px;
  font-size: 14px;
  font-weight: bold;

  display: flex;
  align-items: center;
  gap: 10px;
}

.buttons button span {
  font-size: 16px;
  line-height: 1;
}

h3 {
  margin: 0;
  text-transform: uppercase;
}

.close {
  position: absolute;
  top: 16px;
  right: 16px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 40px;
  color: inherit;
}

.close:hover {
  color: #7950f2;
}
```

### 5. Update **`App.jsx`** component adding some styles:

```jsx
function App() {
  const step = 1;
  return (
    <div className="steps">
      <div className="numbers">
        <div className="active">1</div>
        <div>2</div>
        <div>3</div>
      </div>
      <p className="message">Step: {step}}</p>
      <div className="buttons">
        <button style={{ backgroundColor: "#7950f2", color: "#fff" }}>
          Previous
        </button>
        <button style={{ backgroundColor: "#7950f2", color: "#fff" }}>
          Next
        </button>
      </div>
    </div>
  );
}
export default App;
```

### 6. Copy & paste **`message`** array from **`index.css`** file then complete **`App.jsx`** component:

```jsx
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  console.log(messages);
  const step = 1;

  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step >= 1 ? "active" : ""}`}>1</div>
        <div className={`${step >= 2 ? "active" : ""}`}>2</div>
        <div className={`${step >= 3 ? "active" : ""}`}>3</div>
      </div>

      <p className="message">
        Step: {step}: {messages[step - 1]}
      </p>

      <div className="buttons">
        <button style={{ backgroundColor: "#7950f2", color: "#fff" }}>
          Previous
        </button>
        <button style={{ backgroundColor: "#7950f2", color: "#fff" }}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
```

<img src="./img/section06-lecture057-001.png">

## 📚 Lecture 058: Handling Events the React Way

### 1. Adding **`onClick()`** function:

```jsx
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  console.log(messages);
  const step = 1;
  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step >= 1 ? "active" : ""}`}>1</div>
        <div className={`${step >= 2 ? "active" : ""}`}>2</div>
        <div className={`${step >= 3 ? "active" : ""}`}>3</div>
      </div>
      <p className="message">
        Step: {step}: {messages[step - 1]}
      </p>
      <div className="buttons">
        <button
          style={{ backgroundColor: "#7950f2", color: "#fff" }}
          onClick={() => alert("Previous")}
        >
          Previous
        </button>
        <button
          style={{ backgroundColor: "#7950f2", color: "#fff" }}
          onClick={() => alert("Next")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
export default App;
```

### 2. Right after clicking on `Previous` button:

<img src="./img/section06-lecture058-001.png">

### 3. Right after clicking on `Next` button:

<img src="./img/section06-lecture058-002.png">

### 4. Clarify those situations:

```jsx
<button
    style={{ backgroundColor: '#7950f2', color: '#fff' }}
    onClick={() => alert("Previous")}
    onClick={onMouseEnter={alert("Testing")}}  {/* 👈🏽 */}
>
    Previous
</button>

<button
    style={{ backgroundColor: '#7950f2', color: '#fff' }}
    onClick={() => alert("Next")}
    onClick={() => onMouseEnter={alert("Testing")}}  {/* 👈🏽 */}
>
    Next
</button>
```

### 5. Create handling functions:

```jsx
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  console.log(messages);
  const step = 1;
  const handlePrevious = () => {// 👈🏽 ✅
    alert("Previous");
  };
  const handleNext = () => {// 👈🏽 ✅
    alert("Next");
  };
  return (
    <div className="steps">
      <div className="numbers">
        <div className={`${step >= 1 ? "active" : ""}`}>1</div>
        <div className={`${step >= 2 ? "active" : ""}`}>2</div>
        <div className={`${step >= 3 ? "active" : ""}`}>3</div>
      </div>
      <p className="message">
        Step: {step}: {messages[step - 1]}
      </p>
      <div className="buttons">
        <button
          style={{ backgroundColor: "#7950f2", color: "#fff" }}
          onClick={handlePrevious} {/* 👈🏽 ✅ */}
        >
          Previous
        </button>
        <button
          style={{ backgroundColor: "#7950f2", color: "#fff" }}
          onClick={handleNext} {/* 👈🏽 ✅ */}
        >
          Next
        </button>
      </div>
    </div>
  );
}
```

## 📚 Lecture 059: What is State in React?

<img src="./img/section06-lecture059-001.png">
<img src="./img/section06-lecture059-002.png">
<img src="./img/section06-lecture059-003.png">
<img src="./img/section06-lecture059-004.png">


## 📚 Lecture 060: Creating a State Variable With useState

### 1. Applying **`useState`** hook:
```jsx
// ./src/App.jsx
import { useState } from "react";  // 👈🏽
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  const step = 1;
  
  const arr = useState(1);    // 👈🏽
  console.log("🗣️ arr", arr);  // 👈🏽

  const [step, setStep] = useState(1);
  const handlePrevious = () => {
    alert("Previous");
  }
  const handleNext = () => {
    alert("Next");
  }
  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step>=1 ? 'active' : ''}`}>1</div>
        <div className={`${step>=2 ? 'active' : ''}`}>2</div>
        <div className={`${step>=3 ? 'active' : ''}`}>3</div>
      </div>
      <p className="message">Step: {step}: {messages[step - 1]}</p>
      <div className="buttons">
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handlePrevious}>Previous</button>
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}
export default App
```
<img src="./img/section06-lecture060-001.png">

> As you can see, first array value is 1 however the second array value is a `function`*.

### 2. creating **`step`** variable in **`useState`** hook:
```jsx
// ./src/App.jsx
import { useState } from "react";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  const [step, setStep] = useState(1);
  const handlePrevious = () => {
    //alert("Previous");
    setStep(step - 1);  //👈🏽 ✅
  }
  const handleNext = () => {
    //alert("Next");
    setStep(step + 1);  //👈🏽 ✅
  }
  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step>=1 ? 'active' : ''}`}>1</div>
        <div className={`${step>=2 ? 'active' : ''}`}>2</div>
        <div className={`${step>=3 ? 'active' : ''}`}>3</div>
      </div>
      <p className="message">Step: {step}: {messages[step - 1]}</p>
      <div className="buttons">
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handlePrevious}>Previous</button>
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}
export default App
```
This simple added code enable to click on **`Next`** button:
<img src="./img/section06-lecture060-002.png">
<img src="./img/section06-lecture060-003.png">
<img src="./img/section06-lecture060-004.png">

1. See how background circle numbers changed
2. Message changes

### 3. There are some bugs:

<img src="./img/section06-lecture060-005-bug001.png">
<img src="./img/section06-lecture060-005-bug002.png">

### 4. fixing:
```jsx
import { useState } from "react";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  const [step, setStep] = useState(1);
  const handlePrevious = () => {
    //alert("Previous");
    if(step > 1) setStep(step - 1);  //👈🏽 ✅ 
  }
  const handleNext = () => {
    //alert("Next");
    if(step < 3) setStep(step + 1);  //👈🏽 ✅ 
  }
  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step>=1 ? 'active' : ''}`}>1</div>
        <div className={`${step>=2 ? 'active' : ''}`}>2</div>
        <div className={`${step>=3 ? 'active' : ''}`}>3</div>
      </div>
      <p className="message">Step: {step}: {messages[step - 1]}</p>
      <div className="buttons">
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handlePrevious}>Previous</button>
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}
export default App
```

### useState hook restriction:
1. Must not be inside any other function but componenent function:
<img src="./img/section06-lecture060-006-restriction-function-001.png">
2. Must not be inside any conditional statement:
<img src="./img/section06-lecture060-006-restriction-conditional-001.png">

## 📚 Lecture 061: Don't Set State Manually!
### 1. Change **`step`** variable value manually:
```jsx
import { useState } from "react";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  let [step, setStep] = useState(1);  //👈🏽 ✅ 
  const handlePrevious = () => {
    if(step > 1) setStep(step - 1);
  }
  const handleNext = () => {
    //if(step < 3) setStep(step + 1);
    step = step + 1;  //👈🏽 ✅ 
    console.log("step changed manually: ", step);  //👈🏽 ✅ 
  }
  return (
    <div className="steps">
      <div className="numbers">
        {/*<div className="active">1</div>*/}
        <div className={`${step>=1 ? 'active' : ''}`}>1</div>
        <div className={`${step>=2 ? 'active' : ''}`}>2</div>
        <div className={`${step>=3 ? 'active' : ''}`}>3</div>
      </div>
      <p className="message">Step: {step}: {messages[step - 1]}</p>
      <div className="buttons">
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handlePrevious}>Previous</button>
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}
export default App
```
<img src="./img/section06-lecture061-001-change_manually.png">

### 2. Change a new variable:
```jsx
// ./src/App.jsx
import { useState } from "react";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  const [step, setStep] = useState(1);
  const [test] = useState({name: "Luiggie"});  //👈🏽 ✅ 
  const handlePrevious = () => {
    if(step > 1) setStep(step - 1);
  }
  const handleNext = () => {
    if(step < 3) setStep(step + 1);
    // BAD PRACTICE: ❌
    test.name = "Bruno";  //👈🏽 ✅ 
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
        Step: {step}: {messages[step - 1]} <br />  {/*👈🏽 ✅ */}
        💥 {test.name}  {/*👈🏽 ✅ */}
      </p>
      <div className="buttons">
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handlePrevious}>Previous</button>
        <button style={{ backgroundColor: '#7950f2', color: '#fff' }} onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}
export default App
```
<img src="./img/section06-lecture061-002-change_manually.png">
<img src="./img/section06-lecture061-003-change_manually.png">
<img src="./img/section06-lecture061-004-change_manually.png">

> Each changing from a useState variable must be done using setFunction():
1. changing `step` value using `setStep(step + 1)`
2. changing `test.name` value using `setTest({ name:"Bruno" })`

## 📚 Lecture 62: The Mechanics of State

<img src="./img/section06-lecture062-001.png">
<img src="./img/section06-lecture062-002.png">
<img src="./img/section06-lecture062-003.png">
<img src="./img/section06-lecture062-004.png">


## 📚 Lecture 063: Adding Another Piece of State

### 1. Adding a new state **`isOpen`** and the **fragments**: "<></>"
```jsx
// ./src/App.jsx
import { useState } from "react";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);  // 👈🏽 ✅
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };
  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}> {/* 👈🏽 ✅ */}
        &times;
      </button>
      {isOpen && (  {/* 👈🏽 ✅ */}
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>
          <p className="message">
            Step: {step}: {messages[step - 1]}
          </p>
          <div className="buttons">
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handlePrevious}>
              Previous
            </button>
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handleNext}>
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default App;
```
<img src="./img/section06-lecture063-001.png">
<img src="./img/section06-lecture063-002.png">

> Card component State stays independently the X state.


## 📚 Lecture 064: React Developer Tools

<img src="./img/section06-lecture064-001.png">
<img src="./img/section06-lecture064-002..png">


## 📚 Lecture 065: Updating State Based on Current State


### 1. Repeating the excution. code:
```jsx
// ./src/App.js
import { useState } from "react";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3){
       setStep(step + 1); {/* 👈🏽 ✅ */}
       setStep(step + 1); {/* 👈🏽 ✅ */}
    }
  };
  return (...);
```
Nothing changes

### 2. Adding a callback function:
```jsx
// ./src/App.js
import { useState } from "react";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3){
       setStep((s) => (s + 1)); {/* 👈🏽 ✅ */}
       setStep((s) => (s + 1)); {/* 👈🏽 ✅ */}
    }
  };
  return (...);
```
> It changes from step 1 to step 3.

### Use callback function state in order to update state based on. the current value of that state.
```jsx
// ./src/App.js
import { useState } from "react";
import { useState } from "react";

const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];

function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  const handlePrevious = () => {
    if (step > 1) setStep((s) => (s - 1)); {/* 👈🏽 ✅ */}
  };
  const handleNext = () => {
    if (step < 3) setStep((s) => (s + 1)); {/* 👈🏽 ✅ */}
  };
  return (
    <div>
      <button className="close" onClick={() => setIsOpen(is => !is)}> {/* 👈🏽 ✅ */}
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>
          <p className="message">
            Step: {step}: {messages[step - 1]}
          </p>
          <div className="buttons">
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handlePrevious}>
              Previous
            </button>
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handleNext}>
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
```

## 📚 Lecture 066: More Thoughts About State + State Guidelines

<img src="./img/section06-lecture066-001.png">
<img src="./img/section06-lecture066-002.png">
<img src="./img/section06-lecture066-003.png">


## 📚 Lecture 067: A vanilla Javascript Implementation

### 1. Create **`Steps`** component:
```jsx
// ./src/components/Steps.jsx
import { useState } from "react";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };
  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>
          <p className="message">
            Step: {step}: {messages[step - 1]}
          </p>
          <div className="buttons">
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handlePrevious}>
              Previous
            </button>
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handleNext}>
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default Steps
```

### 2. Meanwhile **`App.jsx`** component:
```jsx
// ./src/App.jsx
import Steps from "./components/Steps";
function App() {
  return (
    <>
      <Steps />
      <Steps />
    </>
  )
}
export default App;
```

---
# 👨🏾‍💻 Section 07: thinking in React: State Management

## 📚 Lecture 090: The "children" Prop: Making a Reusable Button

### 1. Create **`Button`** component:
```jsx
const Button = ({ textColor, bgColor, onClick, text }) => {
  return (
    <button style={{ backgroundColor: bgColor, color: textColor }} onClick={onClick}>
      {text}
    </button>
  );
};
export default Button;
```

### 2. apply this nue **`Button`** component in **`Steps`** component:
```jsx
import { useState } from "react";
import Button from "./Button";

const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];

const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>

          <p className="message">
            Step: {step}: {messages[step - 1]}
          </p>

          <div className="buttons">
            {/*<button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handlePrevious}>
              Previous
            </button>*/}
            <Button                       {/* 👈🏽 ✅ */}
              bgColor="#7950f2" 
              textColor="#fff" 
              text="Previous" 
              onClick={handlePrevious} 
            />
            {/*<button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handleNext}>
              Next
            </button>*/}
            <Button                        {/* 👈🏽 ✅ */}
              bgColor="#7950f2" 
              textColor="#fff" 
              text="Next" 
              onClick={handleNext} 
            />
          </div>
        </div>
      )}
    </>
  );
};
export default Steps;
```

### 3. Adding an emoji:
```jsx
/* ./src/components/Button.jsx */
const Button = ({ textColor, bgColor, onClick, text, emoji }) => {
  return (
    <button style={{ backgroundColor: bgColor, color: textColor }} onClick={onClick}>
      <span>{emoji}</span>{text}
    </button>
  );
};
export default Button;
```

```jsx
/* ./src/components/Steps.jsx */
import { useState } from "react";
import Button from "./Button";

const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];

const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>

          <p className="message">
            Step: {step}: {messages[step - 1]}
          </p>

          <div className="buttons">
            <Button bgColor="#7950f2" textColor="#fff" text="Previous" onClick={handlePrevious} />
            <Button bgColor="#7950f2" textColor="#fff" text="Next" onClick={handleNext} />
          </div>
        </div>
      )}
    </>
  );
};
export default Steps;
```

<img src="./img/section07-lecture090-001.png">

> Issue: emoji is in the same side

### 4. Change **`Button.jsx`** component from self closing to opening/closing tags:
```jsx
import { useState } from "react";
import Button from "./Button";

const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];

const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>

          <p className="message">
            Step: {step}: {messages[step - 1]}
          </p>

          <div className="buttons">
            <Button bgColor="#7950f2" textColor="#fff" onClick={handlePrevious}>
              <span>👈</span> Previous
            </Button>
            <Button bgColor="#7950f2" textColor="#fff" onClick={handleNext}>
              Next <span>👉</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Steps;
```

and
```jsx
const Button = ({ textColor, bgColor, onClick, children }) => {
  return (
    <button style={{ backgroundColor: bgColor, color: textColor }} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
```

## 📚 Lecture 091: More Reusability With the "children" Prop

### 1. Apply the "children" prop in **`Steps`** component in **`message`** class:
```jsx
/* src/components/Steps.jsx */
import { useState } from "react";
import Button from "./Button";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };
  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>
          {/*<p className="message">
            Step: {step}: {messages[step - 1]}
          </p>*/}

          <div className="buttons">
            <Button bgColor="#7950f2" textColor="#fff" onClick={handlePrevious}>
              {" "}
              <span>👈</span> Previous
            </Button>
            <Button bgColor="#7950f2" textColor="#fff" onClick={handleNext}>
              Next <span>👉</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
export default Steps;
```

### 2. Create **`StepMessage`** componenet:
```jsx
/* src/components/StepMessage.jsx */
const StepMessage = ({ step, children }) => {
  return (
    <div className="message">
      <h3>Step: {step}</h3>
      {children}
    </div>
  );
}
export default StepMessage;
```

### 3. Import **`StepMessage`** into **`Steps`** component:
```jsx
/* src/components/Steps.jsx */
import { useState } from "react";
import Button from "./Button";
import StepMessage from "./StepMessage";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };
  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            {/*<div className="active">1</div>*/}
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>
          {/*<p className="message">
            Step: {step}: {messages[step - 1]}
          </p>*/}
          <StepMessage step={step}>{messages[step - 1]}</StepMessage>  // 👈🏽 ✅
          <div className="buttons">
            <Button bgColor="#7950f2" textColor="#fff" onClick={handlePrevious}>
              {" "}
              <span>👈</span> Previous
            </Button>
            <Button bgColor="#7950f2" textColor="#fff" onClick={handleNext}>
              Next <span>👉</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
export default Steps;
```

### 4. Reuse this new component in different components
```jsx
/* src/components/Steps.jsx */
import { useState } from "react";
import Button from "./Button";
import StepMessage from "./StepMessage";
const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];
const Steps = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };
  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={`${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`${step >= 3 ? "active" : ""}`}>3</div>
          </div>
          <StepMessage step={step}>
            {messages[step - 1]}
            <div className="buttons">
              <Button bgColor="#e7e7e7" textColor="#333" onClick={() => alert(`Learn how to ${messages[step - 1]}`)}>
                Learn How!
              </Button>
            </div>
          </StepMessage>
          <div className="buttons">
            <Button bgColor="#7950f2" textColor="#fff" onClick={handlePrevious}>
              {" "}
              <span>👈</span> Previous
            </Button>
            <Button bgColor="#7950f2" textColor="#fff" onClick={handleNext}>
              Next <span>👉</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
export default Steps;
```

```jsx
/* src/App.jsx */
import Steps from "./components/Steps";
import StepMessage from "./components/StepMessage";
function App() {
  return (
    <>
      <Steps />
      <StepMessage step={1}>
        <p>Pass in Content 👍🏽</p>
      </StepMessage>
      <StepMessage step={2}>
        <p>Read children prop 😎</p>
      </StepMessage>
    </>
  );
}
export default App;
```

