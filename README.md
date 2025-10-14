# 🚧 Steps project

## Lecture 057: Let's Build a Steps Component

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

## Lecture 058: Handling Events the React Way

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

## Lecture 059: What is State in React?

<img src="./img/section06-lecture059-001.png">
<img src="./img/section06-lecture059-002.png">
<img src="./img/section06-lecture059-003.png">
<img src="./img/section06-lecture059-004.png">









