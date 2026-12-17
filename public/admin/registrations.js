const config = window.SGCT_CONFIG || {};
const endpoint = config.adminRegistrationsEndpoint;
const rows = document.getElementById('registration-rows');
const notice = document.getElementById('admin-notice');
const villageFilter = document.getElementById('filter-village');
const streetFilter = document.getElementById('filter-street');
const paymentFilter = document.getElementById('filter-payment');
let players = [];
const safe = value => String(value ?? '—');
const paymentStatus = player => {
  const status = String(player.payment_status || '').toLowerCase();
  return status === 'paid' || status === 'successful' ? 'paid' : 'pending';
};
const fee = player => Number(player.registration_fee ?? player.fee ?? 200) || 0;

function render() {
  const shown = players.filter(player => {
    const village = villageFilter.value === 'all' || player.village === villageFilter.value;
    const street = streetFilter.value === 'all' || String(player.street_name || '').toUpperCase() === streetFilter.value;
    const payment = paymentFilter.value === 'all' || paymentStatus(player) === paymentFilter.value;
    return village && street && payment;
  });
  rows.replaceChildren();
  if (!shown.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="5" class="empty-row">No registrations match these filters.</td>';
    rows.append(tr);
    return;
  }
  for (const player of shown) {
    const tr = document.createElement('tr');
    const status = paymentStatus(player);
    const values = [
      player.name,
      `${safe(player.village)}${player.street_name ? ` / ${player.street_name}` : ''}`,
      player.mobile ?? player.phone,
      status === 'paid' ? 'Paid' : 'Pending',
      player.registered_at || player.created_at ? new Date(player.registered_at || player.created_at).toLocaleDateString('en-IN') : '—'
    ];
    values.forEach((value, index) => {
      const cell = document.createElement('td');
      cell.textContent = safe(value);
      if (index === 0) cell.className = 'player-name';
      if (index === 3) {
        const pill = document.createElement('span');
        pill.className = `status-pill ${status}`;
        pill.textContent = safe(value);
        cell.replaceChildren(pill);
      }
      tr.append(cell);
    });
    rows.append(tr);
  }
}

[villageFilter, streetFilter, paymentFilter].forEach(select => select.addEventListener('change', render));

async function load() {
  if (!endpoint) {
    notice.hidden = false;
    return;
  }
  try {
    const response = await fetch(endpoint, { credentials: 'include', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(response.status === 401 ? 'Admin sign-in is required.' : 'Could not load registrations.');
    const data = await response.json();
    players = Array.isArray(data.players) ? data.players : [];
    const paid = players.filter(player => paymentStatus(player) === 'paid');
    const pending = players.filter(player => paymentStatus(player) === 'pending');
    const total = list => list.reduce((sum, player) => sum + fee(player), 0);
    document.getElementById('count-registered').textContent = data.counts?.registered ?? players.length;
    document.getElementById('count-paid').textContent = data.counts?.payment_paid ?? paid.length;
    document.getElementById('count-pending').textContent = data.counts?.payment_pending ?? pending.length;
    document.getElementById('amount-paid').textContent = `₹${Number(data.counts?.total_received ?? total(paid)).toLocaleString('en-IN')}`;
    document.getElementById('amount-pending').textContent = `₹${Number(data.counts?.total_pending ?? total(pending)).toLocaleString('en-IN')}`;
    notice.hidden = true;
    render();
  } catch (error) {
    notice.textContent = error.message;
    notice.hidden = false;
  }
}

load();
if (endpoint) window.setInterval(load, 30000);
