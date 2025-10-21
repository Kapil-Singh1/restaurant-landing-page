// 🔍 SEARCH BAR FUNCTIONALITY
const searchBar = document.getElementById('search-bar');
searchBar.addEventListener('keyup', () => {
  const searchTerm = searchBar.value.toLowerCase();
  document.querySelectorAll('.menu-column li').forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(searchTerm) ? '' : 'none';
  });
});

// ⬆️ BACK TO TOP BUTTON
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 89) {
    backToTopBtn.style.display = 'block';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
