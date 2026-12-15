const messages = document.getElementById('messages');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');

function addMessage(text, who) {
  const item = document.createElement('div');
  item.className = `bubble ${who}`;
  item.textContent = text;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}
function replyTo(question) {
  const q = question.toLowerCase();
  if (q.includes('classroom') || q.includes('room') || q.includes('building')) return 'Use the Campus section to search DYU building references: Management Building, Engineering Building, Library, and Administration Building. Exact room locations should be confirmed with the official DYU campus map.';
  if (q.includes('document') || q.includes('arc') || q.includes('enroll') || q.includes('registration')) return 'The Student Services section introduces document and registration topics. Exact requirements can depend on your situation and current university rules, so please confirm the latest checklist with the responsible DYU office.';
  if (q.includes('cafeteria') || q.includes('food') || q.includes('menu')) return 'Open Campus Life to see Student Restaurant 1F and Shan-jiao Road Food Street listed as food-location references. Current vendors, dishes, and prices are not verified in this prototype.';
  if (q.includes('bus') || q.includes('transport') || q.includes('shuttle')) return 'The Transportation section lists DYU–Yuanlin Station Shuttle, Changhua Bus 6914, and THSR Changhua Shuttle as route references. Confirm current stops and schedules through official transport information; this prototype has no live GPS or arrival data.';
  if (q.includes('calendar') || q.includes('holiday') || q.includes('event') || q.includes('date')) return 'The Campus Life section outlines calendar and event information. Please check official DYU announcements for confirmed dates, holidays, and class suspensions.';
  if (q.includes('tuition') || q.includes('payment') || q.includes('balance') || q.includes('fee')) return 'For tuition and payment, use the Student Services guide to identify what to check. This prototype cannot access personal balances or payment records. Use the official university payment system.';
  if (q.includes('professor') || q.includes('teacher') || q.includes('office hour')) return 'The planned professor information feature would help students find published office locations and consultation hours. Please verify availability through official faculty channels.';
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) return 'Hello! 😊 I can help you explore campus information, academic planning, documents, cafeteria information, and transportation. What would you like to find?';
  return 'I can help you navigate the demo. Try asking about a classroom, student documents, tuition, professor information, calendar, cafeteria, or bus routes. For official or personal information, please contact DYU directly.';
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  addMessage(value, 'user');
  input.value = '';
  setTimeout(() => addMessage(replyTo(value), 'bot'), 350);
});
document.querySelectorAll('[data-q]').forEach(button => button.addEventListener('click', () => {
  const value = button.dataset.q;
  addMessage(value, 'user');
  setTimeout(() => addMessage(replyTo(value), 'bot'), 250);
}));
const search = document.getElementById('campusSearch');
const cards = [...document.querySelectorAll('.feature-card')];
function filterCards() {
  const term = search.value.toLowerCase().trim();
  let count = 0;
  cards.forEach(card => {
    const show = card.dataset.search.includes(term) || card.innerText.toLowerCase().includes(term);
    card.classList.toggle('hidden', !show);
    if (show) count++;
  });
  document.getElementById('noResults').classList.toggle('hidden', count > 0);
}
search.addEventListener('input', filterCards);
document.getElementById('clearSearch').addEventListener('click', () => { search.value=''; filterCards(); });
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => document.getElementById('nav').classList.remove('open')));
