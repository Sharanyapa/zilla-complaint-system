let complaints = [];

function addComplaint() {
  const input = document.getElementById('complaintInput');
  const text = input.value.trim();

  if (text) {
    complaints.push({ text, status: 'Pending' });
    input.value = '';
    renderComplaints();
  }
}

function renderComplaints() {
  const list = document.getElementById('complaintList');
  list.innerHTML = '';

  complaints.forEach((c, index) => {
    const li = document.createElement('li');
    li.textContent = `${c.text} — [${c.status}]`;
    list.appendChild(li);
  });
}
