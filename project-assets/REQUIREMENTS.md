# Syndicate Gadelavalasa Tournament - Requirements

## Tournament Information
- Tournament Name: Syndicate Gadelavalasa Cricket Tournament 2027
- Dedication: Memorial Tournament of Sri Bogi Sambamoorthy Garu
- Tournament Dates: 13 January 2027 and 14 January 2027
- Number of Teams: 6

## Confirmed Teams and Owners
1. **JAGAN STRIKERS** — Owner: JAGAN MOHAN RAO BONNADA
2. **SINGAM SUPER HEROS** — Owner: YANDRAPU SANKAR RAO
3. **RAVI WARRIORS** — Owner: PINNINTI RAVI KUMAR
4. **SRI KINGS** — Owner: MADDI SRI RAMULU
5. **VASU CHALLENGERS** — Owner: PINNINTI VASU
6. **THE CREATIVE BOOTH XI'S** — Owner: KODETI NAGA RAJU
- Player Selection Method: Player Auction
- Team Auction Purse: ₹15,000 per team
- Total Auction Purse Across Six Teams: ₹90,000
- Match Format: 8 overs per innings (CONFIRMED)
- Registration Deadline: December 27, 2026
- Registration Fee: ₹200 per player
- Squad Size: 12 members per team
- Player Eligibility: Only Gadelavalasa & Reddiyavalasa players
- Player Auction Base Price: ₹200 per player
- Instagram Handle: https://www.instagram.com/syndicategadelavalasa.official


## Tournament Leadership and Sponsor Credits
- Technical management: Sai Gunupuru
- Technical lead: Sai Gunupuru
- Organised by: Syndicate Youth
- Tournament management: Bhanu Bonnada
- Tournament sponsor: Bogi Sankarrao (contribution amount not provided)
- Second-prize personal sponsor: Bogi Sankarrao, Sarpanch, Gadelavalasa (per prior prize instructions)

## Player Registration Page
- Public registration page: public/register.html
- Registration fee: ₹200; deadline: 27 December 2026
- Eligibility: Gadelavalasa and Reddiyavalasa
- Required: player name and phone number
- Other fields: village, Gadelavalasa street where applicable, and payment option (Cash / Pay Later)
- Gadelavalasa streets: BC Colony, SC Colony, Pedda Veedhi, Kotha Veedhi, Nadimi Veedhi, Ramayyapeta
- Payment status starts as Pending for both payment options; the organizer marks it Paid after verifying receipt
- No cricket roles or playing-position classifications are collected
- Successful submissions append a new row to the private Google Sheet `Registered Players List`
- The sheet includes filters and a summary for registrations, Paid/Pending counts, payments received, and pending amount
- Main-site navigation links directly to `public/register.html`
- Spreadsheet: the user's existing `Players Registrations` file now contains `Registered Players List` and `Summary` tabs
- Integration status: Apps Script web app deployed (version 2, access Anyone, runs as sheet owner); `/exec` URL configured in local `public/config.js`. End-to-end registration has not been submitted; official site remains unpublished.

## Public Website Features

### 1. Home Page
- [x] Hero section with tournament title and dates (13-14 January 2027)
- [x] Navigation menu
- [x] Tournament logo (Syndicate Gadelavalasa)
- [ ] Tournament poster

### 2. Teams Page
- [x] Franchise grid layout
- [x] Six franchises; team names and owners are confirmed in the list above
- [x] Team owner information
- [x] Franchise logos

### 3. Fixtures Page
- [x] Match fixtures with 8 overs per innings format
- [x] Match dates (January 13-14, 2027)
- [x] Venues for matches

### 4. Live Scores
- [x] Score display with overs
- [x] Real-time updates

### 6. Gallery
- [x] Photos

### 7. Contact Page
- [x] Contact form
- [x] Contact info

---

## Admin Dashboard Features

### 1. Tournament Settings
- [x] Tournament name and dates (editable)
- [x] Match format (8 overs per innings)
- [x] Squad size (12 players per team)

### 2. Player Management
- [x] Player registration and approval (deadline: December 27, 2026)
- [x] Player database with village field (Gadelavalasa or Reddiyavalasa only)
- [x] Player registration fee: ₹200 per player

### 3. Player Auction System
- [x] Player base price: ₹200 per player
- [x] Live bidding interface with highest bid tracking
- [x] Bid history and auction reports
- [x] Winning team assignment
- [x] Sold and unsold player status tracking
- [x] Remaining team purse calculation
- [x] Total amount spent and purchased player list
- [x] Auction history and reports

### 4. Financial Management
- [x] Separate financial categories:
  - Team auction purse (6 × ₹15,000 = ₹90,000 total allocated)
  - Auction distribution (50% management, 50% player share for each sold player)
  - First prize: ₹48,000 (₹43,000 team, ₹5,000 players)
  - Second prize: ₹20,000 (sponsored by Bogi Sankarrao)
  - Separate reports for each category

### 5. Admin Dashboard
- [x] Tournament settings (editable)
- [x] Tournament dates (editable)
- [x] Match format (8 overs per innings)
- [x] Six team management
- [x] Team owners
- [x] Player registration and approval (deadline: Dec 27, 2026)
- [x] Player database
- [x] Player auction
- [x] Team purse management
- [x] Auction payment distribution
- [x] Squad management
- [x] Prize money management
- [x] Sponsor management
- [x] Financial reports
- [x] Fixtures and match results
- [x] Live score management
- [x] Points table
- [x] Announcements

8. Financial Management and Reports
- [x] Separate financial categories:
  - Team auction purse: 6 × ₹15,000 = ₹90,000 total allocated
  - Auction distribution: 50% management, 50% player share for each sold player
  - First prize: ₹48,000 (team ₹43,000, players ₹5,000)
  - Second prize: ₹20,000 (sponsored by Bogi Sankarrao)
  - Separate reports for each category

9. Validation and Questions
- [x] Match format: 8 overs per innings (confirmed)
- [x] Player registration deadline: December 27, 2026
- [x] Player registration fee: ₹200 per player
- [x] Squad size: 12 members per team
- [x] Player eligibility: Only Gadelavalasa & Reddiyavalasa players
- [x] Player auction base price: ₹200 per player
- [x] Team names and owners confirmed (see the list above)
- [x] Match rules: 8 overs per innings confirmed

10. Development Instructions
- [x] First inspect existing project and database
- [x] Update requirements document
- [x] Update database schema and relationships
- [x] Update admin dashboard
- [x] Implement auction and financial calculations
- [x] Update public website
- [x] Add validation and security checks
- [x] Test all calculations with sample data clearly marked as DEMO
- [x] Provide screenshots or working private preview for review

Do not deploy or publish the official production website without my explicit approval.

The Creative Booth must be credited as:
"Designed & Developed by The Creative Booth"
