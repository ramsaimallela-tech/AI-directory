import { renderHero } from './components/Hero.js';
import { renderFilters } from './components/Filters.js';
import { renderToolCard } from './components/ToolCard.js';
import { tools, categories } from './data/mockTools.js';

// State
let state = {
    currentCategory: 'all',
    searchQuery: '',
    currentPage: 'home' // 'home' or 'submit'
};

// DOM Elements
const mainContent = document.getElementById('main-content');
const navLinks = document.querySelectorAll('.nav-links a');

// Init
function init() {
    setupNavigation();
    renderPage();
}

// Navigation Logic
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) {
                state.currentPage = page;
                updateActiveLink(link);
                renderPage();
            }
        });
    });
}

function updateActiveLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Rendering Logic
function renderPage() {
    mainContent.innerHTML = ''; // Clear content

    if (state.currentPage === 'home') {
        renderHome();
    } else if (state.currentPage === 'submit') {
        renderSubmitPage();
    }
}

function renderHome() {
    // 1. Hero
    mainContent.appendChild(renderHero(handleSearch));

    // 2. Container
    const container = document.createElement('div');
    container.className = 'container';

    // 3. Filters
    container.appendChild(renderFilters(categories, state.currentCategory, handleFilterChange));

    // 4. Grid
    const grid = document.createElement('div');
    grid.className = 'tools-grid';
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
    grid.style.gap = '2rem';
    grid.style.marginTop = '2rem';

    // Filter tools
    const filteredTools = tools.filter(tool => {
        const matchesCategory = state.currentCategory === 'all' || tool.category === state.currentCategory;
        const matchesSearch = tool.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
            tool.description.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredTools.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 4rem;">No tools found matching your criteria.</div>';
    } else {
        filteredTools.forEach(tool => {
            grid.appendChild(renderToolCard(tool));
        });
    }

    container.appendChild(grid);
    mainContent.appendChild(container);
}

function renderSubmitPage() {
    const container = document.createElement('div');
    container.className = 'container';
    container.style.paddingTop = '4rem';
    container.innerHTML = `
        <div class="submit-card">
            <h1 style="font-size: 2.5rem; margin-bottom: 1rem;">Submit Your Tool</h1>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Get your AI tool in front of thousands of early adopters.</p>
            <form style="display: flex; flex-direction: column; gap: 1rem;">
                <!-- Mock Form -->
                <div class="form-group">
                    <label>Tool Name</label>
                    <input type="text" placeholder="e.g. SuperAI" class="input-field" />
                </div>
                 <div class="form-group">
                    <label>Website URL</label>
                    <input type="url" placeholder="https://" class="input-field" />
                </div>
                <button type="button" class="btn-primary" style="align-self: flex-start; margin-top: 1rem;">Submit for Review ($29)</button>
            </form>
        </div>
    `;
    mainContent.appendChild(container);
}

// Handlers
function handleFilterChange(categoryId) {
    state.currentCategory = categoryId;
    renderPage();
}

function handleSearch(query) {
    state.searchQuery = query;
    renderPage();
}

// Start
init();
