async function getFavorites() {

    const response = await fetch('/api/favorites');
    const favorites = await response.json();

    console.log(favorites);

    return favorites;
}

getFavorites().then(favorites => {
    const favoritesList = document.getElementById('favorites-list');

    if (favorites.length === 0) {
    favoritesList.textContent = 'No favorite matches saved yet.';
    return;
}
favoritesList.innerHTML = favorites.map(favorite => `
    <div class="favorite-card">
        <h2>${favorite.home_team} vs ${favorite.away_team}</h2>
        <p>League: ${favorite.league}</p>
    </div>
`).join('');
});