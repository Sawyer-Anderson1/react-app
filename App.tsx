import { useState } from "react";
import ButtonToggle from "./components/ButtonToggle";
import Alert from "./components/Alert";

function App() {
  const [showAlert, setShowAlert] = useState(false);

  const buttonColors = [
    "primary",
    "secondary",
    "success",
    "danger",
    "warning",
    "info",
    "light",
    "dark",
    "link",
  ];

  return (
    <div>
      {showAlert && (
        <Alert onClose={() => setShowAlert(false)}>
          You Clicked the Button!
        </Alert>
      )}
      <ButtonToggle
        buttonColors={buttonColors}
        onToggle={() => setShowAlert(true)}
      >
        Don't Click
      </ButtonToggle>
    </div>
  );
}

export default App;
