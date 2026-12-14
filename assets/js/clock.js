const timeEl = document.getElementById('user-time');

  function updateUserTime() {
    const now = new Date();

    timeEl.textContent = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  updateUserTime();
  setInterval(updateUserTime, 1000);