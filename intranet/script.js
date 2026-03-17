// Clock
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  document.getElementById('clock').textContent = timeStr;
  document.getElementById('dateline').textContent = dateStr;
}
updateClock();
setInterval(updateClock, 1000);

// Year
document.getElementById('year').textContent = new Date().getFullYear();
