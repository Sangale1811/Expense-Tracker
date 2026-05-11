import "./App.css";
import { useState, useEffect } from "react";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";

function App() {
  // Load from localStorage
  const [expenses, setExpenses] = useState(() => {
    try {
      const data = localStorage.getItem("expenses");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleAdd = (newExpense) => {
    // prevent empty input (basic validation)
    if (!newExpense.amount || !newExpense.category || !newExpense.date) {
      alert("Please enter amount, category, and date.");
      return;
    }

    // convert amount to number
    newExpense.amount = Number(newExpense.amount);

    setExpenses([...expenses, newExpense]);
  };

  const handleDelete = (id) => {
    const updatedExpenses = expenses.filter((exp) => exp.id !== id);
    setExpenses(updatedExpenses);
  };

  const totalExpense = expenses.reduce(
    (total, exp) => total + Number(exp.amount),
    0,
  );
  return (
    <div className="app-container">
      <div className="card">
        <h1>Expense Tracker</h1>

        <div className="total-amount">
          <p>
            Total Expense: <span>₹ {totalExpense}</span>
          </p>
        </div>

        <AddExpense onAdd={handleAdd} />
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
