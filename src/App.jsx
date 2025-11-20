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
