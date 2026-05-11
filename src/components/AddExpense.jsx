import "./AddExpense.css";
import { useState } from "react";

function AddExpense({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newExpense = {
      id: Date.now() /* It returns current timestamp in milliseconds */,
      amount,
      category,
      date,
    };

    onAdd(newExpense);

    setAmount("");
    setCategory("");
    setDate("");
  };

  return (
    <div className="add-expense-container">
      {/* <h3>Add Expense</h3> */}

      <form className="form-container" onSubmit={handleSubmit}>
        {/* Row 1 */}
        <div className="row">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        {/* Row 2 */}
        <div className="row">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button type="submit">Add Expense</button>
        </div>
      </form>
    </div>
  );
}

export default AddExpense;
