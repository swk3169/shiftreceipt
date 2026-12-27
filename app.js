const KEY = 'shiftreceipt-demo-v1';
const SHIFTS = ['Morning shift', 'Afternoon shift', 'Evening shift'];
const svgIcon = paths => `<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const ICONS = {
  Stock: svgIcon('<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),
  Fridge: svgIcon('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 10h12M9 5.5v2M9 13v3"/>'),
  Damage: svgIcon('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>'),
  Customer: svgIcon('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  Facility: svgIcon('<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>')
};
const CHECK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
let toastTimer;
function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2600);
  if(navigator.vibrate) navigator.vibrate(10); }
const seed = () => ({
  shiftIndex: 2,
  items: [
    { id: 's1', title: 'Fridge B at 8.4°C', note: 'Door seal looks loose. Moved dairy to Fridge A.', category: 'Fridge', urgency: 'urgent', by: 'Mina · Evening', ageHours: 5, carried: 1, ackBy: null, photo: null, resolved: false },
    { id: 's2', title: 'Eggs sold out', note: 'Supplier truck due 10am. Sign is on the shelf.', category: 'Stock', urgency: 'normal', by: 'Jun · Afternoon', ageHours: 8, carried: 1, ackBy: 'Mina', photo: null, resolved: false },
    { id: 's3', title: 'Cracked tile by entrance', note: 'Cone placed. Photo sent to landlord.', category: 'Facility', urgency: 'normal', by: 'Mina · Evening', ageHours: 2, carried: 0, ackBy: null, photo: null, resolved: false },
    { id: 's4', title: 'Regular asked for oat milk', note: 'Third request this week. Consider small order.', category: 'Customer', urgency: 'low', by: 'Sara · Morning', ageHours: 11, carried: 2, ackBy: null, photo: null, resolved: false },
    { id: 's5', title: 'Card reader rebooted', note: 'Working again after restart.', category: 'Facility', urgency: 'normal', by: 'Jun · Afternoon', ageHours: 6, carried: 0, ackBy: 'Mina', photo: null, resolved: true, resolvedBy: 'Mina' }
  ]
});
let state;
try { state = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { state = seed(); }
let pendingPhoto = null;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const rank = { urgent: 0, normal: 1, low: 2 };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function render() {
  const open = state.items.filter(i => !i.resolved)
    .sort((a, b) => rank[a.urgency] - rank[b.urgency] || b.ageHours - a.ageHours);
  const done = state.items.filter(i => i.resolved);
  $('shiftLabel').textContent = SHIFTS[state.shiftIndex];
  $('queueCount').textContent = open.length;
  $('statOpen').textContent = open.length;
  $('statUrgent').textContent = open.filter(i => i.urgency === 'urgent').length;
  $('statCarried').textContent = open.filter(i => i.carried > 0).length;
  const total = state.items.length;
  $('progressBar').style.width = total ? Math.round(done.length / total * 100) + '%' : '0%';
  $('progressText').textContent = total ? `${done.length} of ${total} cleared` : '';
  const oldest = [...open].sort((a, b) => b.ageHours - a.ageHours)[0];
  $('ownerSummary').textContent = open.length
    ? `${open.length} thing${open.length > 1 ? 's' : ''} to fix. Oldest: “${oldest.title}” (${oldest.ageHours}h).`
    : 'All clear. Nothing to fix.';
  const counts = {};
  open.forEach(i => counts[i.category] = (counts[i.category] || 0) + 1);
  const repeat = Object.entries(counts).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1])[0];
  $('repeatSummary').textContent = repeat ? `${repeat[0]} keeps coming up (${repeat[1]}×).` : '';
  $('queue').innerHTML = open.length ? open.map((i, idx) => `
    <article class="item" style="animation-delay:${idx * 60}ms">
      <div class="item-photo">
        ${i.photo ? `<img src="${i.photo}" alt="Photo evidence for ${esc(i.title)}">` : ICONS[i.category] || ICONS.Stock}
        <span class="urgency-chip ${i.urgency}">${i.urgency === 'urgent' ? 'URGENT' : i.urgency === 'low' ? 'LOW' : 'NORMAL'}</span>
      </div>
      <div class="item-body">
        <h3>${esc(i.title)}</h3><p>${esc(i.note)}</p>
        <div class="meta">
          <span class="tag">${esc(i.category)}</span>
          <span class="tag">${esc(i.by)} · ${i.ageHours}h ago</span>
          ${i.carried ? `<span class="tag carried">Carried over ${i.carried}×</span>` : ''}
          ${i.ackBy ? `<span class="tag ack">Seen by ${esc(i.ackBy)}</span>` : ''}
        </div>
        <div class="item-actions">
          ${i.ackBy ? '' : `<button class="btn btn-seen" data-ack="${i.id}" aria-label="Mark seen: ${esc(i.title)}">Seen it</button>`}
          <button class="btn btn-done" data-resolve="${i.id}" aria-label="Mark done: ${esc(i.title)}">Done</button>
        </div>
      </div>
    </article>`).join('')
    : `<div class="empty"><div class="empty-icon">${CHECK.replace('width="18" height="18"','width="26" height="26"')}</div>
       <h3>All clear</h3><p>Nothing unresolved. The next shift<br>starts with a clean slate.</p></div>`;
  $('resolvedCount').textContent = done.length;
  $('resolvedList').innerHTML = done.map(i => `<div>${CHECK}<span>${esc(i.title)} — resolved by ${esc(i.resolvedBy || 'staff')}</span></div>`).join('') || '<div>Nothing done yet.</div>';
  document.querySelectorAll('[data-ack]').forEach(b => b.onclick = () => {
    const item = state.items.find(i => i.id === b.dataset.ack);
    item.ackBy = 'Next shift'; save(); render(); toast('Seen. It stays until it is done.');
  });
  document.querySelectorAll('[data-resolve]').forEach(b => b.onclick = () => {
    const item = state.items.find(i => i.id === b.dataset.resolve);
    item.resolved = true; item.resolvedBy = 'Next shift'; save(); render(); toast('Done. One less thing to carry.');
  });
}

$('nextShiftBtn').onclick = () => {
  state.shiftIndex = (state.shiftIndex + 1) % SHIFTS.length;
  state.items.forEach(i => { if (!i.resolved) { i.carried += 1; i.ageHours += 4; i.ackBy = null; } });
  save(); render(); toast(SHIFTS[state.shiftIndex] + ' is on. Unresolved items carried over.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
$('resetBtn').onclick = () => { state = seed(); save(); render(); toast('Demo reset.'); };
$('photoInput').onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { pendingPhoto = reader.result; $('photoPreview').src = pendingPhoto; $('photoPreview').hidden = false; $('photoLabel').textContent = 'Photo attached — tap to change'; };
  reader.readAsDataURL(file);
};
$('addForm').onsubmit = e => {
  e.preventDefault();
  state.items.unshift({
    id: 'u' + Date.now(), title: $('titleInput').value.trim(), note: $('noteInput').value.trim(),
    category: $('categoryInput').value, urgency: $('urgencyInput').value,
    by: 'You · ' + SHIFTS[state.shiftIndex].replace(' shift', ''), ageHours: 0, carried: 0,
    ackBy: null, photo: pendingPhoto, resolved: false
  });
  e.target.reset(); pendingPhoto = null; $('photoPreview').hidden = true; $('photoLabel').textContent = 'Add photo evidence';
  save(); render(); toast('Left for the next shift. It will not disappear.');
  document.querySelector('.queue-section').scrollIntoView({ behavior: 'smooth' });
};
save(); render();
