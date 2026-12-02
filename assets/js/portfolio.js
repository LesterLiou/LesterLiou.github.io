const filters = document.querySelector('.paper-filters');
const buttons = Array.from(filters.querySelectorAll('button'));
const papers = document.querySelectorAll('.paper');
const status = document.querySelector('#publication-status');

filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button');
  if (!selected) return;

  const year = selected.dataset.filter;
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === selected)));

  let visible = 0;
  papers.forEach((paper) => {
    const matches = year === 'all' || paper.dataset.year === year;
    paper.hidden = !matches;
    visible += Number(matches);
  });

  status.textContent = year === 'all'
    ? `Showing all ${visible} conference papers.`
    : `Showing ${visible} conference papers from ${year}.`;
});
