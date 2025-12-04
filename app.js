let incomeAmount = 0;
let savingsAmount = 0;

function saveSetup() {
  const incomeInput = document.getElementById('income');
  const savingsInput = document.getElementById('savings');

  incomeAmount = parseFloat(incomeInput.value);
  savingsAmount = parseFloat(savingsInput.value);

  if (!incomeAmount || !savingsAmount) {
    alert("Please enter both income and savings.");
    return;
  }

  localStorage.setItem('income', incomeAmount);
  localStorage.setItem('savings', savingsAmount);

  document.getElementById('setup-form').classList.add('d-none');
  document.getElementById('expense-form').classList.remove('d-none');

  fetchExpenses();
}

// Load setup from localStorage
window.onload = () => {
  const income = localStorage.getItem('income');
  const savings = localStorage.getItem('savings');

  if (income && savings) {
    incomeAmount = parseFloat(income);
    savingsAmount = parseFloat(savings);
    document.getElementById('setup-form').classList.add('d-none');
    document.getElementById('expense-form').classList.remove('d-none');
    fetchExpenses();
  }
};

document.getElementById('expense-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;

  await fetch('http://localhost:3000/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, amount, category, date: new Date() })
  });

  document.getElementById('title').value = '';
  document.getElementById('amount').value = '';
  fetchExpenses();
});

async function fetchExpenses() {
  const res = await fetch('http://localhost:3000/expenses');
  const data = await res.json();

  const listDiv = document.getElementById('expenses-list');
  const totalSpan = document.getElementById('total');
  const incomeDisplay = document.getElementById('income-display');
  const savingsDisplay = document.getElementById('savings-display');
  const balanceDisplay = document.getElementById('balance-display');
  const categorySummary = document.getElementById('category-summary');

  listDiv.innerHTML = '';
  categorySummary.innerHTML = '';
  let total = 0;
  let categorySpend = {};
  const now = new Date();

  data.forEach(item => {
    const date = new Date(item.date);
    if (date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()) {
      const div = document.createElement('div');
      div.className = 'card mb-2 p-2';
      div.innerHTML = `<strong>${item.title}</strong> — ₹${item.amount} [${item.category}] (${date.toLocaleDateString()})`;
      listDiv.appendChild(div);

      total += item.amount;
      categorySpend[item.category] = (categorySpend[item.category] || 0) + item.amount;
    }
  });

  totalSpan.textContent = total;
  incomeDisplay.textContent = incomeAmount;
  savingsDisplay.textContent = savingsAmount;
  balanceDisplay.textContent = incomeAmount - (total + savingsAmount);

  for (let cat in categorySpend) {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between';
    li.innerHTML = `<span>${cat}</span> <span>₹${categorySpend[cat]}</span>`;
    categorySummary.appendChild(li);
  }
}
