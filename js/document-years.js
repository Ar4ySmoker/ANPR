const yearTabs = Array.from(document.querySelectorAll('.document-years [role="tab"]'));

function selectDocumentYear(selected) {
  for (const tab of yearTabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
}

yearTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDocumentYear(tab));
  tab.addEventListener('keydown', (event) => {
    const last = yearTabs.length - 1;
    const positions = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const next = yearTabs[positions[event.key]];
    selectDocumentYear(next);
    next.focus();
  });
});
