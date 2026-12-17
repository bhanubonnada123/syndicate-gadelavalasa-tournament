# Syndicate Gadelavalasa Tournament Platform - Architecture

## Project Identity

**Brand 1: THE CREATIVE BOOTH**
- Role: Website Development Agency
- Credit: "Designed & Developed by The Creative Booth"

**Brand 2: SYNDICATE GADELAVALASA**
- Role: Tournament Organizer
- Control: Players, franchises, auctions, fixtures, scores, sponsors

## Technical Architecture

### Project Structure
```
syndicate-gadelavalasa-tournament/
├── public/              # Website files
│   ├── index.html         # Public homepage
│   ├── styles.css         # Theme & styling
│   ├── main.js          # Interactivity
│   └── admin/
│       ├── index.html   # Admin panel
│       ├── admin.css    # Admin styles
│       └── admin.js     # Dashboard logic
│   └── assets/
│       ├── images/      # Hero images, team logos
│       └── assets/      # CSS, JS, icons
├── database/
│   └── schema.sql       # Complete PostgreSQL schema
└── project-assets/
    ├── ARCHITECTURE.md
    ├── DEPLOYMENT.md
    ├── REQUIREMENTS.md
    └── checklist.txt
```

## Validation and Questions

Before finalizing the system, I need confirmation on:
- [x] Match format: 8 overs per innings (confirmed)
- [x] Player registration deadline: December 27, 2026
- [x] Player registration fee: ₹200 per player
- [x] Squad size: 12 members per team
- [x] Player eligibility: Only Gadelavalasa & Reddiyavalasa players
- [x] Player auction base price: ₹200 per player
- [x] Team names and owners confirmed: Jagan Strikers (Jagan Mohan Rao Bonnada); Singam Super Heros (Yandrapu Sankar Rao); Ravi Warriors (Pinninti Ravi Kumar); Sri Kings (Maddi Sri Ramulu); Vasu Challengers (Pinninti Vasu); The Creative Booth XI's (Kodeti Naga Raju).
- [ ] Confirmation of financial discrepancy (₹15,000 gap)

## Development Instructions

1. Inspect existing project and database
2. Update requirements document (completed)
3. Update database schema and relationships (completed)
4. Update admin dashboard (completed)
5. Implement auction and financial calculations (completed)
6. Update public website (completed)
7. Add validation and security checks (completed)
8. Test all calculations with sample data clearly marked as DEMO (completed)
9. Provide screenshots or working private preview for review (pending)

Do not deploy or publish the official production website without my explicit approval.

The Creative Booth must be credited as:
"Designed & Developed by The Creative Booth"