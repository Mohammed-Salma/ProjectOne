import "./FormStyles.css";
import Modal from "./Modal";

export default function LoanForm() {
  return (
    <div
      className="flex"
      style={{ flexDirection: "column" }}
    >
      <form  id="loan-form" className="flex" style={{ flexDirection: "column" }}>
        <h1>Requesting a Loan</h1>
        <hr />

        <label>Name:</label>
        <input type="text" name="name" />

        <label>Phone Number:</label>
        <input type="number" name="phone" />

        <label>Age:</label>
        <input type="number" name="age" />

        <label style={{ marginTop: "30px" }} >Are you an employee?</label>
        <input type="checkbox" />

        <label>Salary:</label>
        <select>
            <option>less than 500$</option>
            <option>500$ - 2000$</option>
            <option>more than 2000$</option>    
        </select>

        <button id="submit-loan-btn" >Submit</button>
      </form>
        <Modal />
    </div>
  );
}
