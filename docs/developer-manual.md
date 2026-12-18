# Kickaboot Developer Manual

## 1. Installation

Make sure Node.js, npm, and Git are installed. Clone the repository and install the dependencies.

```bash
git clone https://github.com/bbeyene-lgtm/kickaboot.git
cd kickaboot
npm install
```

## 2. Environment Setup

Create a `.env` file in the main project folder and add your Supabase and Highlightly API credentials.

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
HIGHLIGHTLY_API_KEY=your_api_key
```

Create a Supabase table called `favorites` with the following columns:

- id (int8, auto-generated primary key)
- created_at (timestamptz)
- match_id (text)
- home_team (text)
- away_team (text)
- league (text)
- match_date (timestamptz)

Do not upload the `.env` file to GitHub.

## 3. Running the Application

Run the following command in the terminal:

```bash
node index.js
```

Open `http://localhost:3000` in your browser.

## 4. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/matches | Retrieves football matches from Highlightly. |
| GET | /api/favorites | Retrieves saved matches from Supabase. |
| POST | /api/favorites | Saves a match to Supabase. |

The POST endpoint requires `matchId`, `homeTeam`, `awayTeam`, `league`, and `matchDate`.

## 5. JavaScript Libraries

- **Chart.js:** Displays football statistics using charts.
- **DataTables:** Allows users to search, sort, and navigate match data.

## 6. Testing

Test the application manually using a browser and Insomnia.

- Check that all pages and navigation links work.
- Verify that matches load correctly.
- Save a match and check the Favorites page.
- Test the charts, search bar, sorting, and pagination.
- Check the browser console for errors.

There are currently no automated tests.

## 7. Known Bugs and Limitations

- Only Premier League matches are currently retrieved.
- Users may save duplicate matches.
- Users cannot remove saved matches.
- Favorites are shared between users.
- Statistics are limited to the retrieved API data.

## 8. Future Improvements

- Add more football leagues.
- Include live scores and player statistics.
- Add league standings and team comparisons.
- Allow users to create personal accounts.
- Allow users to remove favorite matches.
- Prevent duplicate favorites.
- Improve mobile accessibility.