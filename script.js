const form = document.getElementById("entryForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const entryList = document.getElementById("entryList");
const resetBtn = document.getElementById("resetBtn");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editId = null;

/* CREATE & UPDATE */
form.addEventListener("submit", e => {
  e.preventDefault();

  const entry = {
    id: editId ?? Date.now(),
    description: descriptionInput.value,
    amount: Number(amountInput.value),
    type: typeInput.value
  };

  if (editId) {
    entries = entries.map(item => item.id === editId ? entry : item);
    editId = null;
  } else {
    entries.push(entry);
  }

  saveAndRender();
  form.reset();
});

/* READ */
function renderEntries(filter = "all") {
  entryList.innerHTML = "";

  const filtered = filter === "all"
    ? entries
    : entries.filter(e => e.type === filter);

  filtered.forEach(entry => {
    const li = document.createElement("li");
    li.className = `flex justify-between items-center p-2 rounded 
      ${entry.type === "income" ? "bg-green-100" : "bg-red-100"}`;

    li.innerHTML = `
      <span>${entry.description} - ₹${entry.amount}</span>
      <div class="space-x-1">
        <button class="bg-yellow-400 px-2 rounded" onclick="editEntry(${entry.id})">Edit</button>
        <button class="bg-red-500 text-white px-2 rounded" onclick="deleteEntry(${entry.id})">Delete</button>
      </div>
    `;

    entryList.appendChild(li);
  });

  updateSummary();
}

/* EDIT */
function editEntry(id) {
  const entry = entries.find(e => e.id === id);
  descriptionInput.value = entry.description;
  amountInput.value = entry.amount;
  typeInput.value = entry.type;
  editId = id;
}

/* DELETE */
function deleteEntry(id) {
  entries = entries.filter(e => e.id !== id);
  saveAndRender();
}

/* SUMMARY */
function updateSummary() {
  let income = 0;
  let expense = 0;

  entries.forEach(e => {
    e.type === "income" ? income += e.amount : expense += e.amount;
  });

  totalIncomeEl.textContent = income;
  totalExpenseEl.textContent = expense;
  balanceEl.textContent = income - expense;
}

/* FILTERS */
document.querySelectorAll("input[name='filter']").forEach(radio => {
  radio.addEventListener("change", () => renderEntries(radio.value));
});

/* RESET */
resetBtn.addEventListener("click", () => {
  form.reset();
  editId = null;
});

/* LOCAL STORAGE */
function saveAndRender() {
  localStorage.setItem("entries", JSON.stringify(entries));
  renderEntries();
}

renderEntries();
