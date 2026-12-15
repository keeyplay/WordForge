const timeEl = document.getElementById('user-time');
const reg = document.getElementById('user-reg');

  function updateUserTime() {
    const now = new Date();

    timeEl.textContent = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
    reg.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  updateUserTime();
  setInterval(updateUserTime, 1000);