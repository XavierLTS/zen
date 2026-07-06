const addButton = document.getElementById('addButton');
const closeButton = document.getElementById('closeButton');
const modal = document.getElementById('modal');
const recordForm = document.getElementById('recordForm');
const recordsContainer = document.getElementById('recordsContainer');

let records = JSON.parse(localStorage.getItem('fitnessRecords')) || [];
let editingIndex = null;

addButton.addEventListener('click', () => {
  modal.classList.remove('hidden');
});

closeButton.addEventListener('click', () => {
  modal.classList.add('hidden');
});

recordForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(recordForm);
  const record = {
    date: formData.get('date'),
    weight: formData.get('weight'),
    activities: formData.get('activities'),
    notes: formData.get('notes')
  };

  if (editingIndex !== null) {
    records[editingIndex] = record;
    editingIndex = null;
  } else {
    records.push(record);
  }

  saveAndRender();
  recordForm.reset();
  modal.classList.add('hidden');
});

function saveAndRender() {
  localStorage.setItem('fitnessRecords', JSON.stringify(records));
  renderRecords();
}

function renderRecords() {
  recordsContainer.innerHTML = '';

  if(records.length === 0){
    recordsContainer.innerHTML = `
    <div style="
     grid-column: 1 / -1;
     text-align: center; 
     color: #ffffff;
     font-size: 20px;
     ">
     <p >No records yet. Click ➕ to add your first recorder!</p>
    </div>
    `
    
    return;
  }
  records.forEach((record, index) => {
    const card = document.createElement('div');
    card.className = 'record-card';
    card.innerHTML = `
      <h1>Fitness Card</h1>
      <table>
        <tr><td><strong>Date:</strong></td><td>${record.date}</td></tr>
        <tr><td><strong>Weight:</strong></td><td>${record.weight} kg</td></tr>
        <tr><td><strong>Activities:</strong></td><td>${record.activities}</td></tr>
        <tr><td><strong>Notes:</strong></td><td>${record.notes}</td></tr>
      </table>
      <div class="record-actions">
        <button onclick="editRecord(${index})">Edit</button>
        <button onclick="deleteRecord(${index})">Delete</button>
      </div>
    `;
    recordsContainer.appendChild(card);
  });
}

window.editRecord = function(index) {
  const r = records[index];
  recordForm.date.value = r.date;
  recordForm.weight.value = r.weight;
  recordForm.activities.value = r.activities;
  recordForm.notes.value = r.notes;
  editingIndex = index;
  modal.classList.remove('hidden');
};

window.deleteRecord = function(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    records.splice(index, 1);
    saveAndRender();
  }
};

renderRecords();
