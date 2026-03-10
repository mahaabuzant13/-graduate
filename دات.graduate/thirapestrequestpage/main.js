
document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(i => i.classList.remove('active'));
    link.classList.add('active');
  });
});

const urgentToggle = document.getElementById('urgentToggle');
const requestCards = document.querySelectorAll('.request-card');

if (urgentToggle) {
  let showUrgentOnly = true;

  urgentToggle.addEventListener('click', () => {
    showUrgentOnly = !showUrgentOnly;
    urgentToggle.classList.toggle('active', showUrgentOnly);

    requestCards.forEach(card => {
      const isUrgent = card.dataset.urgent === 'true';
      card.style.display = showUrgentOnly && !isUrgent ? 'none' : '';
    });
  });

  
  requestCards.forEach(card => {
    const isUrgent = card.dataset.urgent === 'true';
    card.style.display = !isUrgent ? 'none' : '';
  });
}


requestCards.forEach(card => {
  const acceptBtn = card.querySelector('.btn-accept');
  const rejectBtn = card.querySelector('.btn-reject');
  const statusChip = card.querySelector('.status-chip');

  if (!statusChip) return;

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      statusChip.textContent = 'تم القبول';
      statusChip.classList.remove('status-pending', 'status-rejected');
      statusChip.classList.add('status-accepted');
      card.dataset.status = 'accepted';
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
      statusChip.textContent = 'تم الرفض';
      statusChip.classList.remove('status-pending', 'status-accepted');
      statusChip.classList.add('status-rejected');
      card.dataset.status = 'rejected';
    });
  }
});