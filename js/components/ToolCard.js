export function renderToolCard(tool) {
    const card = document.createElement('div');
    card.className = 'tool-card';

    // Inline styles for card (since we are doing no-build, keeping it simple or could move to css)
    // We will rely on class names and global CSS for better organization, but setting innerHTML here.

    const verifiedBadge = tool.verified
        ? `<span class="badge-verified"><i class="fa-solid fa-check-circle"></i> Verified</span>`
        : '';

    const stars = '★'.repeat(Math.round(tool.rating)) + '☆'.repeat(5 - Math.round(tool.rating));

    card.innerHTML = `
        <div class="card-header">
            <div class="card-logo-wrapper">
                <img src="${tool.logo}" alt="${tool.name}" class="card-logo" onerror="this.src='https://via.placeholder.com/50'"/>
            </div>
            <div class="card-title-row">
                <h3>${tool.name}</h3>
                ${verifiedBadge}
            </div>
        </div>
        <div class="card-body">
            <p class="tool-desc">${tool.description}</p>
            <div class="tool-meta">
                <span class="rating"><span style="color: #fbbf24; margin-right: 5px;">${stars}</span> (${tool.reviews})</span>
                <span class="price-tag">${tool.price}</span>
            </div>
            <div class="tool-tags">
                ${tool.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
            </div>
        </div>
        <div class="card-footer">
            <a href="#" class="btn-details">View Details</a>
            <button class="btn-icon"><i class="fa-regular fa-heart"></i></button>
        </div>
    `;

    return card;
}
