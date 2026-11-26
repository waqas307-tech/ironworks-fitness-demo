// IronWorks Fitness — small helpers: mobile menu, today's hours,
// scroll animations, and the current year in the footer.

// 1) Mobile menu: the three-line button opens and closes the links.
var menuButton = document.getElementById('menu-button');
var mainNav = document.getElementById('main-nav');

menuButton.addEventListener('click', function () {
  var isOpen = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close the menu after a link is tapped (nicer on phones).
mainNav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

// 2) Today's hours: pick the right row for the real day of the week.
// getDay() gives 0 = Sunday, 1 = Monday, ... 6 = Saturday.
var hoursByDay = {
  0: '8:00 AM – 6:00 PM',   // Sunday
  1: '5:00 AM – 10:00 PM',  // Monday
  2: '5:00 AM – 10:00 PM',  // Tuesday
  3: '5:00 AM – 10:00 PM',  // Wednesday
  4: '5:00 AM – 10:00 PM',  // Thursday
  5: '5:00 AM – 10:00 PM',  // Friday
  6: '7:00 AM – 8:00 PM'    // Saturday
};

var today = new Date().getDay();
document.getElementById('today-hours').textContent = hoursByDay[today];

// Highlight today's row in the hours table and add a short note.
var rows = document.querySelectorAll('#hours-table tr');
rows.forEach(function (row) {
  var days = row.getAttribute('data-days').split(',');
  if (days.indexOf(String(today)) !== -1) {
    row.classList.add('today');
    document.getElementById('today-note').textContent =
      'The highlighted row is today — we are open ' + hoursByDay[today] + '.';
  }
});

// 3) Reveal on scroll: the hidden starting state (.reveal-init) is added
// here by JavaScript, never in the CSS default — so if JavaScript fails,
// every section stays fully visible.
var revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  revealItems.forEach(function (item) { item.classList.add('reveal-init'); });
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        watcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { watcher.observe(item); });
}

// 4) Current year in the footer.
document.getElementById('year').textContent = new Date().getFullYear();
