import "./FormStyles.css";
import Modal from "./Modal";
import { useState } from "react";

export default function LoanForm() {
  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loanInputs, setLoanInputs] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salary: "",
  });

  const btnIsDisabled =
    loanInputs.name === "" ||
    loanInputs.phoneNumber === "" ||
    loanInputs.age === "";

  function handleFormSubmit(e) {
    e.preventDefault();
    setErrorMessage(null);
    if (loanInputs.age < 18) {
      setErrorMessage("You must be at least 18 years old to request a loan.");
    } else if (
      loanInputs.phoneNumber.length < 10 ||
      loanInputs.phoneNumber.length > 12
    ) {
      setErrorMessage("Please enter a valid phone number.");
    }
    setShowModal(true);
  }

  function handleDivClick() {
    if (showModal) {
      setShowModal(false);
    }
  }

  return (
    <div
      onClick={handleDivClick}
      className="flex"
      style={{ flexDirection: "column" }}
    >
      <form id="loan-form" className="flex" style={{ flexDirection: "column" }}>
        <h1>Requesting a Loan</h1>
        <hr />

        <label>Name:</label>
        <input
          value={loanInputs.name}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, name: e.target.value })
          }
        />

        <label>Phone Number:</label>
        <input
          value={loanInputs.phoneNumber}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, phoneNumber: e.target.value })
          }
        />

        <label>Age:</label>
        <input
          value={loanInputs.age}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, age: e.target.value })
          }
        />

        <label style={{ marginTop: "30px" }}>Are you an employee?</label>
        <input
          type="checkbox"
          checked={loanInputs.isEmployee}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, isEmployee: e.target.checked })
          }
        />

        <label>Salary:</label>
        <select
          value={loanInputs.salary}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, salary: e.target.value })
          }
        >
          <option>less than 500$</option>
          <option>500$ - 2000$</option>
          <option>more than 2000$</option>
        </select>

        <button
          className={btnIsDisabled ? "disabled" : ""}
          id="submit-loan-btn"
          onClick={handleFormSubmit}
          disabled={btnIsDisabled}
        >
          Submit
        </button>
      </form>
      <Modal isVisable={showModal} errorMessage={errorMessage} />
    </div>
  );
}
