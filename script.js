const budgetForm = document.querySelector("#budget-form");
const expenseForm = document.querySelector("#expense-form");
const expenseList = document.querySelector("#expense-list");
const budgetInput = document.querySelector("#budget");
const expenseNameInput = document.querySelector("#expense-name");
const expenseAmountInput = document.querySelector("#expense-amount");
const expenseCategoryInput = document.querySelector("#expense-category");
const budgetTotal = document.querySelector("#budget-total");
const spentTotal = document.querySelector("#spent-total");
const remainingTotal = document.querySelector("#remaining-total");

let budget = 0;
let expenses = [];

const formatCurrency = (value) =>
  new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);

const updateSummary = () => {
  const spent = expenses.reduce((total, item) => total + item.amount, 0);
  const remaining = budget - spent;
  budgetTotal.textContent = formatCurrency(budget);
  spentTotal.textContent = formatCurrency(spent);
  remainingTotal.textContent = formatCurrency(remaining);
  remainingTotal.classList.toggle("negative", remaining < 0);
  remainingTotal.classList.toggle("positive", remaining >= 0);
};

const renderExpenses = () => {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    const empty = document.createElement("li");
    empty.className = "expense-item";
    empty.innerHTML = `<span>Zatiaľ žiadne výdavky.</span>`;
    expenseList.appendChild(empty);
    return;
  }

  expenses.forEach((expense) => {
    const item = document.createElement("li");
    item.className = "expense-item";
    item.innerHTML = `
      <span>${expense.name}</span>
      <small>${expense.category}</small>
      <strong>${formatCurrency(expense.amount)}</strong>
      <button type="button" data-id="${expense.id}">🗑️</button>
    `;
    expenseList.appendChild(item);
  });
};

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  budget = Number.parseFloat(budgetInput.value) || 0;
  updateSummary();
  budgetForm.reset();
});

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = expenseNameInput.value.trim();
  const amount = Number.parseFloat(expenseAmountInput.value);
  if (!name || Number.isNaN(amount)) {
    return;
  }

  expenses.push({
    id: crypto.randomUUID(),
    name,
    amount,
    category: expenseCategoryInput.value,
  });

  renderExpenses();
  updateSummary();
  expenseForm.reset();
});

expenseList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { id } = button.dataset;
  expenses = expenses.filter((expense) => expense.id !== id);
  renderExpenses();
  updateSummary();
});

renderExpenses();
updateSummary();
