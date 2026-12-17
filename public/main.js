// Syndicate Gadelavalasa Tournament Platform
// Vanilla JavaScript - No frameworks required

// DOM Elements
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');

// Mobile Navigation Toggle
hamburger?.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Smooth Scroll
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        nav.classList.remove('active');
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Loader
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.remove();
    }
});

// API Configuration
const API_CONFIG = {
    SUPABASE_URL: 'https://YOUR-PROJECT.supabase.co',
    ANON_KEY: 'YOUR-ANON-KEY'
};

// API Client
const apiClient = {
    async request(endpoint, options = {}) {
        const url = `${API_CONFIG.SUPABASE_URL}/rest/v1/${endpoint}`;
        const headers = {
            'apikey': API_CONFIG.ANON_KEY,
            'Authorization': `Bearer ${API_CONFIG.ANON_KEY}`,
            'Content-Type': 'application/json',
            ...options.headers
        };

        try {
            const response = await fetch(url, { ...options, headers });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return null;
        }
    },

    get(endpoint) {
        return this.request(endpoint);
    },

    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
};

// Tournament Data (Sample - will be replaced by API)
const tournamentData = {
    teams: [
        { id: 1, name: 'Mumbai Indians', owner: 'Owner A', logo: 'assets/images/team1.jpg' },
        { id: 2, name: 'Chennai Super Kings', owner: 'Owner B', logo: 'assets/images/team2.jpg' },
        { id: 3, name: 'Kolkata Knight Riders', owner: 'Owner C', logo: 'assets/images/team3.jpg' },
        { id: 4, name: 'RCB', owner: 'Owner D', logo: 'assets/images/team4.jpg' },
        { id: 5, name: 'Delhi Capitals', owner: 'Owner E', logo: 'assets/images/team5.jpg' },
        { id: 6, name: 'Punjab Kings', owner: 'Owner F', logo: 'assets/images/team6.jpg' }
    ],

    fixtures: [
        { id: 1, team1: 'Mumbai Indians', team2: 'Chennai Super Kings', date: '2026-03-15', venue: 'Mumbai', status: 'upcoming' },
        { id: 2, team1: 'RCB', team2: 'Delhi Capitals', date: '2026-03-16', venue: 'Bangalore', status: 'upcoming' }
    ],

    points: [
        { pos: 1, team: 'Mumbai Indians', matches: 5, won: 4, lost: 1, points: 8, nrr: 1.25 },
        { pos: 2, team: 'Chennai Super Kings', matches: 5, won: 3, lost: 2, points: 6, nrr: 0.85 }
    ],

    sponsors: [
        { name: 'Title Sponsor', logo: 'assets/images/sponsor1.png' },
        { name: 'Official Sponsor', logo: 'assets/images/sponsor2.png' }
    ]
};

// Render Functions
function renderTeams() {
    const container = document.getElementById('teams-container');
    if (!container) return;

    container.innerHTML = tournamentData.teams.map(team => `
        <div class="team-card">
            <img src="${team.logo}" alt="${team.name}">
            <h3>${team.name}</h3>
            <p class="owner">Owner: ${team.owner}</p>
        </div>
    `).join('');
}

function renderFixtures() {
    const container = document.getElementById('fixtures-container');
    if (!container) return;

    container.innerHTML = tournamentData.fixtures.map(fixture => `
        <div class="fixture-item">
            <div>
                <strong>${fixture.team1}</strong> vs <strong>${fixture.team2}</strong>
            </div>
            <span>${fixture.date} - ${fixture.venue} (${fixture.status})</span>
        </div>
    `).join('');
}

function renderPointsTable() {
    const container = document.getElementById('points-table-body');
    if (!container) return;

    container.innerHTML = tournamentData.points.map(team => `
        <tr>
            <td>${team.pos}</td>
            <td>${team.team}</td>
            <td>${team.matches}</td>
            <td>${team.won}</td>
            <td>${team.lost}</td>
            <td>${team.points}</td>
            <td>${team.nrr.toFixed(2)}</td>
        </tr>
    `).join('');
}

function renderSponsors() {
    const container = document.getElementById('sponsors-container');
    if (!container) return;

    container.innerHTML = tournamentData.sponsors.map(sponsor => `
        <div class="sponsor-item">
            <img src="${sponsor.logo}" alt="${sponsor.name}">
            <span>${sponsor.name}</span>
        </div>
    `).join('');
}

// Live Score Updates
function updateLiveScores() {
    const container = document.getElementById('live-scores');
    if (!container) return;

    // Simulate real-time updates
    container.innerHTML = tournamentData.fixtures.filter(f => f.status === 'live').map(fixture => `
        <div class="match-card">
            <div class="match-info">
                <span class="team">${fixture.team1}</span>
                <span class="vs">vs</span>
                <span class="team">${fixture.team2}</span>
            </div>
            <div class="score">
                <span class="runs">--/--</span>
                <span class="overs">(-- ov)</span>
            </div>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTeams();
    renderFixtures();
    renderPointsTable();
    updateLiveScores();

    // Update live scores every 30 seconds
    setInterval(updateLiveScores, 30000);
});

// Contact Form Handler
document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
        // In production, this would submit to an API
        await apiClient.post('contact_messages', {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
            created_at: new Date().toISOString()
        });

        alert('Thank you for your message!');
        form.reset();
    } catch (error) {
        alert('Error sending message. Please try again.');
    }
});

// Export for admin panel
window.tournamentAPI = {
    apiClient,
    tournamentData,
    renderTeams,
    renderFixtures,
    renderPointsTable
};