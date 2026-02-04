export function renderFilters(categories, currentCategory, onSelect) {
    const wrapper = document.createElement('div');
    wrapper.className = 'filters-wrapper';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat.id === currentCategory ? 'active' : ''}`;
        btn.textContent = cat.name;
        btn.onclick = () => onSelect(cat.id);
        wrapper.appendChild(btn);
    });

    return wrapper;
}
