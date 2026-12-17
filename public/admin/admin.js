// Admin Dashboard JavaScript
// Syndicate Gadelavalasa Tournament Management Platform

// DOM Elements
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const sections = document.querySelectorAll('[id]');
const adminSection = document.getElementById('admin-section');

// Navigation Handler
sidebarLinks.forEach(link => {
    link.addEventListener('click', e => {
        const target = link.getAttribute('data-section');
        if (!target) return;
        e.preventDefault();

        // Update active link
        document.querySelector('.sidebar-link.active')?.classList.remove('active');
        link.classList.add('active');

        // Show target section
        document.querySelectorAll('[id]').forEach(section => {
            section.style.display = section.id === target ? 'block' : 'none';
        });
    });
});

// Modal Management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Player Registration Management
class PlayerManager {
    constructor() {
        this.players = [];
        this.init();
    }

    init() {
        this.loadPlayers();
        this.renderPlayerTable();
    }

    async loadPlayers() {
        // Load from localStorage for demo
        const stored = localStorage.getItem('tournament_players');
        this.players = stored ? JSON.parse(stored) : this.getSamplePlayers();
    }

    savePlayers() {
        localStorage.setItem('tournament_players', JSON.stringify(this.players));
    }

    getSamplePlayers() {
        return [];
    }

    addPlayer(player) {
        player.id = this.players.length + 1;
        player.registered_date = new Date().toISOString();
        player.village = player.village || 'Gadelavalasa'; // Default village
        this.players.push(player);
        this.savePlayers();
        return player;
    }

    renderPlayerTable() {
        const container = document.getElementById('players-table-body');
        if (!container) return;

        container.innerHTML = this.players.length === 0
            ? '<tr><td colspan="10" class="text-center">No players registered</td></tr>'
            : this.players.map((player, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${player.name || 'N/A'}</td>
                    <td>${player.age || 'N/A'}</td>
                    <td>${player.role || 'N/A'}</td>
                    <td>${player.village || 'N/A'}</td>
                    <td>${player.franchise || 'Unassigned'}</td>
                    <td>₹${(player.registration_fee / 100).toFixed(2)} / ₹${(player.registration_fee / 100).toFixed(2)}</td>
                    <td>${player.payment_status || 'Pending'}</td>
                    <td>
                        <button class="btn btn-sm btn-success" onclick="editPlayer(${player.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deletePlayer(${player.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </td>
                </tr>
            `).join('');

        document.getElementById('player-count').textContent = this.players.length;
    }
}

// Franchise Manager
class FranchiseManager {
    constructor() {
        this.franchises = [
            { id: 1, name: 'JAGAN STRIKERS', owner: 'JAGAN MOHAN RAO BONNADA', budget_remaining: 15000, total_spent: 0 },
            { id: 2, name: 'SINGAM SUPER HEROS', owner: 'YANDRAPU SANKAR RAO', budget_remaining: 15000, total_spent: 0 },
            { id: 3, name: 'RAVI WARRIORS', owner: 'PINNINTI RAVI KUMAR', budget_remaining: 15000, total_spent: 0 },
            { id: 4, name: 'SRI KINGS', owner: 'MADDI SRI RAMULU', budget_remaining: 15000, total_spent: 0 },
            { id: 5, name: 'VASU CHALLENGERS', owner: 'PINNINTI VASU', budget_remaining: 15000, total_spent: 0 },
            { id: 6, name: 'THE CREATIVE BOOTH XI\\'S', owner: 'KODETI NAGA RAJU', budget_remaining: 15000, total_spent: 0 }
        ];
    }

    getFranchise(id) {
        return this.franchises.find(f => f.id === id);
    }

    getFranchises() {
        return this.franchises;
    }

    updateBudget(franchiseId, newBudget) {
        const franchise = this.getFranchise(franchiseId);
        if (franchise) {
            franchise.budget_remaining = newBudget;
            franchise.total_spent = 15000 - newBudget;
        }
    }
}

// Auction Manager - Enhanced with payment distribution
class AuctionManager {
    constructor() {
        this.auctionedPlayers = [];
        this.soldPlayers = [];
        this.unsoldPlayers = [];
        this.auctionHistory = [];
    }

    addPlayerToAuction(playerId, basePrice) {
        this.auctionedPlayers.push({
            id: playerId,
            base_price: basePrice,
            status: 'available',
            current_bid: basePrice,
            bid_history: [{ bid: basePrice, timestamp: new Date().toISOString(), franchise_id: null }]
        });
    }

    bidOnPlayer(playerId, franchiseId, bidAmount) {
        const player = this.auctionedPlayers.find(p => p.id === playerId);
        if (!player || player.status !== 'available') return false;

        const franchise = this.getFranchise(franchiseId);
        if (!franchise || franchise.budget_remaining < bidAmount) return false;

        // Deduct budget
        franchise.budget_remaining -= bidAmount;
        franchise.total_spent += bidAmount;

        // Mark as sold
        player.status = 'sold';
        player.sold_to = franchise.name;
        player.winning_bid = bidAmount;
        player.sold_to_franchise = franchise.name;

        // Add to sold players
        this.soldPlayers.push({
            ...player,
            franchise_name: franchise.name,
            bid_amount: bidAmount
        });

        // Add to auction history
        this.auctionHistory.push({
            player_id: playerId,
            franchise_id: franchiseId,
            bid_amount: bidAmount,
            timestamp: new Date().toISOString()
        });

        return true;
    }

    getAuctionStatus() {
        return {
            total: this.auctionedPlayers.length,
            sold: this.soldPlayers.length,
            unsold: this.auctionedPlayers.filter(p => p.status === 'available').length,
            total_bids: this.auctionedPlayers.length
        };
    }

    getPlayerAuctionStatus(playerId) {
        const player = this.auctionedPlayers.find(p => p.id === playerId);
        if (player) {
            return {
                status: player.status,
                current_bid: player.current_bid,
                base_price: player.base_price,
                franchise: player.franchise_id ? this.getFranchise(player.franchise_id)?.name : 'None'
            };
        }
        return null;
    }

    // Payment distribution calculation
    calculatePaymentDistribution(bidAmount) {
        const managementShare = Math.floor(bidAmount / 2);
        const playerShare = Math.floor(bidAmount / 2);
        return {
            management_share: managementShare,
            player_share: playerShare,
            total_distributed: bidAmount
        };
    }
}

// Points Table Manager
class PointsTableManager {
    constructor() {
        this.teams = [];
        this.matches = [];
    }

    calculatePoints(oversPerSide = 8, points = { win: 2, noResult: 1 }): number {
        // Points calculation based on match result
        // This would be populated from match results in a real system
        return 0;
    }

    calculateNRR(teamMatches) {
        // NRR calculation would be based on actual match data
        return 0.000;
    }
}

// Financial Manager
class FinancialManager {
    constructor() {
        this.teams = new FranchiseManager();
        this.players = new PlayerManager();
        this.auction = new AuctionManager();
        this.prizeMoney = new PrizeMoneyManager();
    }

    calculateFinancialSummary() {
        const registrationRevenue = this.players.players
            .filter(p => p.registration_status === 'paid').length * 200;

        const auctionIncome = this.auction.auctionedPlayers.length > 0
            ? this.auction.auctionedPlayers.reduce((sum, p) => sum + p.winning_bid, 0)
            : 0;

        const firstPrize = 48000;
        const secondPrize = 20000;

        return {
            totalRegistration: registrationRevenue,
            auctionIncome: auctionIncome,
            firstPrizeTeam: 43000,
            firstPrizePlayers: 5000,
            secondPrizeTeam: 20000,
            secondPrizeSponsor: 20000,
            auctionManagementShare: auctionIncome / 2,
            auctionPlayerShare: auctionIncome / 2,
            totalRevenue: totalRegistration + auctionIncome + 48000 + 20000
        };
    }

    calculatePaymentDistribution(bidAmount) {
        const managementShare = Math.floor(bidAmount / 2);
        const playerShare = Math.floor(bidAmount / 2);
        return {
            management_share: managementShare,
            player_share: playerShare,
            total_distributed: bidAmount
        };
    }
}

// Prize Money Manager
class PrizeMoneyManager {
    constructor() {
        this.prizeMoney = {
            first_prize: {
                total_amount: 48000,
                team_allocation: 43000,
                player_allocation: 5000,
                sponsor_name: null,
                sponsor_type: null,
                attribution_note: null
            },
            second_prize: {
                total_amount: 20000,
                team_allocation: 20000,
                player_allocation: 0,
                sponsor_name: 'Bogi Sankarrao',
                sponsor_type: 'personal',
                attribution_note: 'Second prize sponsored by Bogi Sankarrao, Sarpanch, Gadelavalasa - personal contribution'
            }
        };
}

// Initialize Managers
const playerManager = new PlayerManager();
const franchiseManager = new FranchiseManager();
const auctionManager = new AuctionManager();
const financialManager = new FinancialManager();

// Global Functions for Modal Buttons
window.editPlayer = function(id) {
    alert(`Edit player ${id}`);
};

window.deletePlayer = function(id) {
    if (confirm('Are you sure you want to delete this player?')) {
        playerManager.players = playerManager.players.filter(p => p.id !== id);
        playerManager.savePlayers();
        playerManager.renderPlayerTable();
    }
};

// Contact Form Handler
document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
        // Store messages in localStorage for demo
        const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        messages.push({
            id: Date.now(),
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
            date: new Date().toISOString()
        });
        localStorage.setItem('contact_messages', JSON.stringify(messages));

        alert('Thank you for your message!');
        form.reset();
    } catch (error) {
        alert('Error sending message. Please try again.');
    }
};

// Logout Handler
document.getElementById('logout-btn')?.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'login.html';
    }
};

// Update Dashboard Stats
function updateDashboardStats() {
    document.getElementById('player-count').textContent = playerManager.players.length;
    document.getElementById('franchise-count').textContent = franchiseManager.getFranchises().length;

    const financialData = financialManager.calculateFinancialSummary();
    document.getElementById('financial-status').textContent = `₹${financialData.total}`;
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardStats();
});

// Export for global access
window.PlayerManager = PlayerManager;
window.FranchiseManager = FranchiseManager;
window.AuctionManager = AuctionManager;
window.FinancialManager = FinancialManager;
window.PrizeMoneyManager = PrizeMoneyManager;