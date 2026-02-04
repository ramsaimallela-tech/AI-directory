export function renderHero(onSearch) {
    const hero = document.createElement('section');
    hero.className = 'hero-section';
    hero.innerHTML = `
        <div class="container hero-content">
            <h1 class="hero-title">Discover the Best <span class="text-gradient">AI Tools</span></h1>
            <p class="hero-subtitle">Curated directory of the best AI tools for every niche. Honest reviews, verified data.</p>
            
            <div class="search-bar-wrapper">
                <i class="fa-solid fa-search search-icon"></i>
                <input type="text" placeholder="Search for 'social media', 'agents', or 'writing'..." id="hero-search-input">
            </div>
            
            <div class="hero-stats">
                <div class="stat-item"><span class="count">1,250+</span> Tools</div>
                <div class="stat-item"><span class="count">50k+</span> Reviews</div>
                <div class="stat-item"><span class="count">Daily</span> Updates</div>
            </div>
        </div>
    `;

    // Attach event listener to input
    const input = hero.querySelector('#hero-search-input');
    input.addEventListener('input', (e) => {
        onSearch(e.target.value);
    });

    return hero;
}
