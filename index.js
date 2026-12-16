const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');

const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/api/favorites', async (req, res) => {
  console.log('Attempting to get all saved matches');

  const { data, error } = await supabase.from('favorites').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/api/favorites', async (req, res) => {
  console.log('Attempting to add Favorite');
  console.log(`Request: ${JSON.stringify(req.body)}`);

 const matchId = req.body.matchId;
const homeTeam = req.body.homeTeam;
const awayTeam = req.body.awayTeam;
const league = req.body.league;
const matchDate = req.body.matchDate;
  
  if (!matchId || !homeTeam || !awayTeam || !league || !matchDate) {
    return res.status(400).json({
        message: 'Missing required match information'
    });
}

  const { data, error } = await supabase
    .from('favorites')
    .insert([
  {
    match_id: matchId,
    home_team: homeTeam,
    away_team: awayTeam,
    league: league,
    match_date: matchDate,
  },
])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

  app.get('/api/matches', async (req, res) => {

const response = await fetch(
    'https://soccer.highlightly.net/matches?leagueId=33973&season=2026',
    {
        headers: {
            'x-rapidapi-key': process.env.HIGHLIGHTLY_API_KEY
        }
    }
);
const data = await response.json();

res.json(data);
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
