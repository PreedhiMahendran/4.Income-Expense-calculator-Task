// Data structure
let entries = JSON.parse(localStorage.getItem('entries')) || [];

// Save to localStorage
function saveEntries() {
  localStorage.setItem('entries', JSON.stringify(entries));
}

// Load initial
function init() {
  displayEntries();
  updateTotals();
}

function updateTotals() {
  const income = entries
    .filter(e => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0);
  const expense = entries
    .filter(e => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);

  document.getElementById('totalIncome').textContent = `Total Income: ₹${income.toFixed(2)}`;
  document.getElementById('totalExpense').textContent = `Total Expense: ₹${expense.toFixed(2)}`;
  document.getElementById('netBalance').textContent = `Net Balance: ₹${(income - expense).toFixed(2)}`;
}

function displayEntries(filter = 'all') {
  const listEl = document.getElementById('entryList');
  listEl.innerHTML = '';

  entries.forEach(entry => {
    if ( filter === 'all' || entry.type === filter ) {
      const li = document.createElement('li');
      li.className = 'flex justify-between items-center border p-3 rounded';
      li.innerHTML = `
        <div>
          <span class="font-semibold">${entry.description}</span> 
          <span class="text-sm text-gray-600">(${entry.type})</span> – ₹${entry.amount.toFixed(2)}
        </div>
        <div class="space-x-2">
          <button class="editBtn borderpx-2 py-1 rounded " data-id="${entry.id}">Edit</button>
          <button class="deleteBtn bg-red-500  px-2 py-1 rounded" data-id="${entry.id}">Delete</button>
        </div>
      `;
      listEl.appendChild(li);
    }
  });

  // Attach event listeners for edit/delete
  document.querySelectorAll('.editBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-id'));
      editEntry(id);
    });
  });
  document.querySelectorAll('.deleteBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-id'));
      deleteEntry(id);
    });
  });
}

function addEntry() {
  const descEl = document.getElementById('description');
  const amtEl = document.getElementById('amount');
  const typeEl = document.getElementById('entryType');

  const description = descEl.value.trim();
  const amount = parseFloat(amtEl.value);
  const type = typeEl.value;

  if ( description !== '' && !isNaN(amount) && amount > 0 ) {
    const entry = {
      id: Date.now(),
      description,
      amount,
      type
    };
    entries.push(entry);
    saveEntries();
    displayEntries(getCurrentFilter());
    updateTotals();
    resetFields();
  } else {
    alert('Please enter valid description and amount.');
  }
}

function resetFields() {
  document.getElementById('description').value = '';
  document.getElementById('amount').value = '';
  document.getElementById('entryType').value = 'income';
}

function editEntry(id) {
  const entry = entries.find(e => e.id === id);
  if (!entry) return;
  document.getElementById('description').value = entry.description;
  document.getElementById('amount').value = entry.amount;
  document.getElementById('entryType').value = entry.type;

  
  // Remove original so next Add acts as update
  entries = entries.filter(e => e.id !== id);
  saveEntries();
  displayEntries(getCurrentFilter());
  updateTotals();
}

function deleteEntry(id) {
  if ( confirm('Are you sure you want to delete this entry?') ) {
    entries = entries.filter(e => e.id !== id);
    saveEntries();
    displayEntries(getCurrentFilter());
    updateTotals();
  }
}

function getCurrentFilter() {
  const selected = document.querySelector('input[name="filter"]:checked');
  return selected ? selected.value : 'all';
}

function resetAll() {
    if (confirm('Are you sure you want to permanently clear ALL income and expense entries?')) {
        // 1. Clear the data array
        entries = [];
        
        // 2. Clear localStorage
        localStorage.removeItem('entries');

        // 3. Update the UI
        displayEntries(getCurrentFilter());
        updateTotals();
        resetFields();

        alert('All entries have been cleared.');
    }
}

// Filter change
document.querySelectorAll('input[name="filter"]').forEach(radio => {
  radio.addEventListener('change', () => {
    displayEntries(radio.value);
  });
});

// Button events
document.getElementById('addBtn').addEventListener('click', addEntry);
document.getElementById('resetBtn').addEventListener('click', resetAll);


// On page load
window.addEventListener('DOMContentLoaded', init);
