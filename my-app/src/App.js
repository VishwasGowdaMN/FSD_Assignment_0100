import { useState } from "react";
import CreditCard from "./CreditCard";
import CardForm from "./CardForm";
import "./App.css";

function App() {
  const [submitted, setSubmitted] = useState(null);

  const handleConfirm = (values) => {
    setSubmitted(values);
  };

  return (
    <div className="app">
      <div className="app-left">
        <h1>Credit Card Preview</h1>

        <CreditCard
          name={submitted?.name}
          number={submitted?.number}
          expMonth={submitted?.expMonth}
          expYear={submitted?.expYear}
          cvc={submitted?.cvc}
        />
      </div>

      <div className="app-right">
        <CardForm onConfirm={handleConfirm} />
      </div>
    </div>
  );
}

export default App;