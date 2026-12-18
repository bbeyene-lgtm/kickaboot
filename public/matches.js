async function getMatches() {
    const response = await fetch('/api/matches');
    const result = await response.json();
    console.log(result);
    const matches = result.data;

    return matches;
}


async function saveFavorite(match) {

    const favorite = {
        matchId: String(match.id),
        homeTeam: match.homeTeam.name,
        awayTeam: match.awayTeam.name,
        league: match.league.name,
        matchDate: match.date
    };

    const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(favorite)
    });

    if (response.ok) {
        alert('Match saved to favorites!');
    } else {
        alert('Unable to save match.');
    }
}

getMatches().then(matches => {
    const matchesList = document.getElementById('matches-list');

     matchesList.innerHTML = matches.map(match => `
        <div class="match-card">

            <div class="match-teams">

                <div class="team">
                    <img src="${match.homeTeam.logo}" alt="Home team logo">
                    <h3>${match.homeTeam.name}</h3>
                </div>

                <span class="versus">VS</span>

                <div class="team">
                    <img src="${match.awayTeam.logo}" alt="Away team logo">
                    <h3>${match.awayTeam.name}</h3>
                </div>

            </div>

            <p>League: ${match.league.name}</p>

            <p>Date: ${new Date(match.date).toLocaleDateString()}</p>

            <p>Time: ${new Date(match.date).toLocaleTimeString()}</p>

            <p>Status: ${match.state.description}</p>

            <p>Score: ${match.state.score?.current ?? 'Not available'}</p>
            <button class="favorite-button" data-id="${match.id}">
    ☆ Save to Favorites
</button>

        </div>
    `).join('');
    const favoriteButtons = document.querySelectorAll('.favorite-button');
    favoriteButtons.forEach(button => {
    button.addEventListener('click', () => {
        const matchId = button.dataset.id;

const selectedMatch = matches.find(match =>
    String(match.id) === matchId
);
if (selectedMatch) {
    saveFavorite(selectedMatch);
}

    });
});

});