import "./ExpenseList.css";

function ExpenseList({ expenses = [], onDelete }) {
  return (
    <div className="expense-container">
      <h3>Expense List</h3>

      {expenses.map((exp) => {
        return (
          <div className="expense-item" key={exp.id}>
            <span>
              <span className="amount">₹ {exp.amount}</span> | {exp.category} |{" "}
              {exp.date}
            </span>
            <button className="delete-btn" onClick={() => onDelete(exp.id)}>
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ExpenseList;
