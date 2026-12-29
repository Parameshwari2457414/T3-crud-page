
const nameInput = document.getElementById('name');
const domainInput = document.getElementById('domain');
const records = document.getElementById('records');
const msg = document.getElementById('msg');

async function load() {
  const response = await fetch('/api/interns');
  const data = await response.json();

  records.innerHTML = '';

  if (data.length === 0) {
    records.textContent = 'No records yet.';
    return;
  }

  data.forEach(item => {
    const p = document.createElement('p');
    const b = document.createElement('b');

    b.textContent = item.name;
    p.appendChild(b);
    p.append(' — ' + item.domain + ' ');

    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.onclick = () => editItem(item.id, item.name, item.domain);

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.className = 'secondary';
    del.onclick = () => delItem(item.id);

    p.append(edit, del);
    records.appendChild(p);
  });
}

async function addItem() {
  const name = nameInput.value.trim();
  const domain = domainInput.value.trim();

  if (!name || !domain) {
    msg.textContent = 'Name and domain are required';
    return;
  }

  const response = await fetch('/api/interns', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, domain })
  });

  const data = await response.json();
  msg.textContent = data.message || data.error;

  if (response.ok) {
    nameInput.value = '';
    domainInput.value = '';
    await load();
  }
}

async function editItem(id, oldName, oldDomain) {
  const newName = prompt('Intern name', oldName);
  if (newName === null) return;

  const newDomain = prompt('Domain', oldDomain);
  if (newDomain === null) return;

  const response = await fetch('/api/interns/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: newName,
      domain: newDomain
    })
  });

  const data = await response.json();
  msg.textContent = data.message || data.error;
  await load();
}

async function delItem(id) {
  const response = await fetch('/api/interns/' + id, {
    method: 'DELETE'
  });

  const data = await response.json();
  msg.textContent = data.message || data.error;
  await load();
}

window.addItem = addItem;
load();
