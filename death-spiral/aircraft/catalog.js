(() => {
  const search = document.querySelector('#model-search');
  const variant = document.querySelector('#model-variant');
  const counter = document.querySelector('#model-count');
  const empty = document.querySelector('#model-empty');
  const factions = [...document.querySelectorAll('.hangar-faction')];
  const cards = [...document.querySelectorAll('[data-model]')];
  if (!search || !variant || !counter || !empty || !cards.length) return;
  const key = name => name.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '');
  function updateSearch() {
    const query = key(search.value);
    let count = 0;
    for (const card of cards) {
      card.hidden = !key(card.dataset.model).includes(query);
      if (!card.hidden) count++;
    }
    for (const faction of factions) {
      faction.hidden = !faction.querySelector('[data-model]:not([hidden])');
    }
    counter.textContent = count === 1 ? '1 aircraft found' : count + ' aircraft';
    empty.hidden = count !== 0;
  }
  function updateVersion() {
    for (const card of cards) {
      const link = card.querySelector('.hangar-render');
      const path = link.getAttribute('data-' + variant.value);
      if (!path || link.getAttribute('href') === path) continue;
      link.href = path;
      link.querySelector('img').src = path;
    }
  }
  search.addEventListener('input', updateSearch);
  variant.addEventListener('change', updateVersion);
  updateSearch();
  updateVersion();
  document.querySelector('.hangar-controls').hidden = false;
})();
