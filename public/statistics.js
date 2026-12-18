async function getMatches() {
    const response = await fetch('/api/matches');
    const result = await response.json();

    return result.data;
}

getMatches().then(matches => {

    const totalMatches = matches.length;

    const completedMatches = matches.filter(match =>
        match.state.description === 'Finished'
    ).length;

    const upcomingMatches = matches.filter(match =>
        match.state.description === 'Not started'
    ).length;

document.getElementById('total-matches').textContent = totalMatches;

document.getElementById('completed-matches').textContent = completedMatches;

document.getElementById('upcoming-matches').textContent = upcomingMatches;

const ctx = document.getElementById('matchStatusChart');

new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Completed', 'Upcoming', 'Other'],
        datasets: [{
            data: [
                completedMatches,
                upcomingMatches,
                totalMatches - completedMatches - upcomingMatches
            ],
            backgroundColor: [
                '#646464',
                '#d4af37',
                '#ffffff'
            ],
            borderColor: '#1e1e1e'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: 'white'
                }
            }
        }
    }
});


const tableBody = document.getElementById('matches-table-body');
tableBody.innerHTML = matches.map(match => `
    <tr>
        <td>${match.homeTeam.name}</td>
        <td>${match.awayTeam.name}</td>
        <td>${match.league.name}</td>
        <td>${new Date(match.date).toLocaleDateString()}</td>
        <td>${match.state.description}</td>  
          </tr>
`).join('');


new DataTable('#matchesTable', {
    pageLength: 10,
    searching: true,
    ordering: true,
    paging: true
});

});
