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

// Confirmed tournament data. Fixtures and results remain empty until approved by the organizer.
const tournamentData = {
    teams: [
        { id: 1, name: 'JAGAN STRIKERS', owner: 'JAGAN MOHAN RAO BONNADA' },
        { id: 2, name: 'SINGAM SUPER HEROS', owner: 'YANDRAPU SANKAR RAO' },
        { id: 3, name: 'RAVI WARRIORS', owner: 'PINNINTI RAVI KUMAR' },
        { id: 4, name: 'SRI KINGS', owner: 'MADDI SRI RAMULU' },
        { id: 5, name: 'VASU CHALLENGERS', owner: 'PINNINTI VASU' },
            { id: 6, name: "THE CREATIVE BOOTH XI'S", owner: 'KODETI NAGA RAJU' }
    ],
    fixtures: [],
    points: [],
    sponsors: []
};

// Render only confirmed franchise details. Team logos are pending.
function renderTeams() {
    const container = document.getElementById('teams-container');
    if (!container) return;
    container.innerHTML = tournamentData.teams.map(team =>
        '<article class="team-card"><span class="team-number">TEAM ' + String(team.id).padStart(2, '0') +
        '</span><h3>' + team.name + '</h3><p class="team-owner">OWNER: ' + team.owner + '</p></article>'
    ).join('');
}

function renderFixtures() {
    const container = document.getElementById('fixtures-container');
    if (!container) return;
    container.innerHTML = tournamentData.fixtures.length
        ? tournamentData.fixtures.map(fixture => '<div class="fixture-item"><strong>' + fixture.team1 +
          ' vs ' + fixture.team2 + '</strong><span>' + fixture.date + ' · ' + fixture.venue + '</span></div>').join('')
        : '<p class="pending-info">Fixtures will be published after the organizer confirms the schedule.</p>';
}

function renderPointsTable() {
    const container = document.getElementById('points-table-body');
    if (!container) return;
    container.innerHTML = tournamentData.points.length
        ? tournamentData.points.map(team => '<tr><td>' + team.pos + '</td><td>' + team.team +
          '</td><td>' + team.matches + '</td><td>' + team.won + '</td><td>' + team.lost +
          '</td><td>' + team.points + '</td><td>' + Number(team.nrr).toFixed(2) + '</td></tr>').join('')
        : '<tr><td colspan="7" class="pending-info">The points table will appear after matches begin.</td></tr>';
}

function renderSponsors() {
    const container = document.getElementById('sponsors-container');
    if (!container) return;
    container.innerHTML = tournamentData.sponsors.map(sponsor =>
        '<div class="sponsor-item"><span>' + sponsor.name + '</span></div>'
    ).join('');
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