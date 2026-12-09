(() => {
  'use strict';

  function bind(root, update) {
    const from = root.querySelector('[data-publication-from]');
    const to = root.querySelector('[data-publication-to]');
    const read = (input, fallback) => Number.isFinite(input.valueAsNumber)
      ? Math.min(Number(input.max), Math.max(Number(input.min), Math.round(input.valueAsNumber)))
      : fallback;
    let years = {from:Number(from.defaultValue), to:Number(to.defaultValue)};

    function commit(edited) {
      let start = read(from, years.from), end = read(to, years.to);
      if (start > end) {
        if (edited === to) start = end;
        else end = start;
      }
      from.value = start;
      to.value = end;
      const changed = start !== years.from || end !== years.to;
      years = {from:start, to:end};
      if (edited && changed) update();
    }

    commit();
    for (const input of [from, to]) {
      input.addEventListener('change', () => commit(input));
      input.addEventListener('blur', () => commit(input));
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          commit(input);
        }
      });
    }
    return () => years;
  }

  window.PublicationYears = {bind};
})();
