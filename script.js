// Datos de ejemplo de equipos de fútbol
const footballTeams = [
    {
        id: 1,
        name: "Real Madrid",
        league: "La Liga",
        country: "España",
        stadium: "Santiago Bernabéu",
        founded: 1902,
        website: "https://www.realmadrid.com",
        description: "Uno de los clubes más exitosos del mundo con múltiples Champions League."
    },
    {
        id: 2,
        name: "FC Barcelona",
        league: "La Liga",
        country: "España",
        stadium: "Camp Nou",
        founded: 1899,
        website: "https://www.fcbarcelona.com",
        description: "Conocido por su estilo de juego y cantera, La Masía."
    },
    {
        id: 3,
        name: "Manchester United",
        league: "Premier League",
        country: "Inglaterra",
        stadium: "Old Trafford",
        founded: 1878,
        website: "https://www.manutd.com",
        description: "Uno de los clubes más populares del mundo con una rica historia."
    },
    {
        id: 4,
        name: "Manchester City",
        league: "Premier League",
        country: "Inglaterra",
        stadium: "Etihad Stadium",
        founded: 1880,
        website: "https://www.mancity.com",
        description: "Dominante en la Premier League en los últimos años."
    },
    {
        id: 5,
        name: "Bayern Munich",
        league: "Bundesliga",
        country: "Alemania",
        stadium: "Allianz Arena",
        founded: 1900,
        website: "https://fcbayern.com",
        description: "El equipo más exitoso de Alemania con múltiples Champions League."
    },
    {
        id: 6,
        name: "Juventus",
        league: "Serie A",
        country: "Italia",
        stadium: "Allianz Stadium",
        founded: 1897,
        website: "https://www.juventus.com",
        description: "Uno de los clubes más exitosos de Italia con múltiples scudettos."
    },
    {
        id: 7,
        name: "Paris Saint-Germain",
        league: "Ligue 1",
        country: "Francia",
        stadium: "Parc des Princes",
        founded: 1970,
        website: "https://www.psg.fr",
        description: "Dominante en la liga francesa en la última década."
    },
    {
        id: 8,
        name: "Club América",
        league: "Liga MX",
        country: "México",
        stadium: "Estadio Azteca",
        founded: 1916,
        website: "https://clubamerica.com.mx",
        description: "Uno de los clubes más populares y exitosos de México."
    },
    {
        id: 9,
        name: "Chelsea FC",
        league: "Premier League",
        country: "Inglaterra",
        stadium: "Stamford Bridge",
        founded: 1905,
        website: "https://www.chelseafc.com",
        description: "Conocido por sus recientes éxitos en Champions League."
    },
    {
        id: 10,
        name: "Liverpool FC",
        league: "Premier League",
        country: "Inglaterra",
        stadium: "Anfield",
        founded: 1892,
        website: "https://www.liverpoolfc.com",
        description: "Uno de los clubes más exitosos de Inglaterra con una gran historia."
    },
    {
        id: 11,
        name: "AC Milan",
        league: "Serie A",
        country: "Italia",
        stadium: "San Siro",
        founded: 1899,
        website: "https://www.acmilan.com",
        description: "Uno de los clubes más exitosos de Europa con múltiples Champions."
    },
    {
        id: 12,
        name: "Inter de Milán",
        league: "Serie A",
        country: "Italia",
        stadium: "San Siro",
        founded: 1908,
        website: "https://www.inter.it",
        description: "Rival histórico del AC Milan, con múltiples títulos internacionales."
    }
];

// Variables globales
let favorites = JSON.parse(localStorage.getItem('footballFavorites')) || [];

// Elementos del DOM
const leagueSelect = document.getElementById('league-select');
const teamSearch = document.getElementById('team-search');
const searchBtn = document.getElementById('search-btn');
const randomTeamBtn = document.getElementById('random-team-btn');
const resultsContainer = document.getElementById('results-container');
const favoritesContainer = document.getElementById('favorites-container');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar todos los equipos al cargar
    displayTeams(footballTeams);
    
    // Configurar eventos de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Actualizar navegación activa
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Mostrar sección correspondiente
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
            
            // Si es la sección de favoritos, actualizar la lista
            if (targetId === 'favoritos') {
                displayFavorites();
            }
        });
    });
    
    // Evento para filtrar por liga
    leagueSelect.addEventListener('change', function() {
        const selectedLeague = this.value;
        if (selectedLeague) {
            const filteredTeams = footballTeams.filter(team => 
                team.league === selectedLeague
            );
            displayTeams(filteredTeams);
        } else {
            displayTeams(footballTeams);
        }
    });
    
    // Evento para búsqueda de equipo
    searchBtn.addEventListener('click', searchTeam);
    teamSearch.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchTeam();
        }
    });
    
    // Evento para equipo aleatorio
    randomTeamBtn.addEventListener('click', showRandomTeam);
    
    // Mostrar favoritos si hay
    if (favorites.length > 0) {
        displayFavorites();
    }
});

// Mostrar equipos en la sección de resultados
function displayTeams(teams) {
    if (teams.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <h3><i class="fas fa-exclamation-circle"></i> No se encontraron equipos</h3>
                <p>Intenta con otra búsqueda o selecciona una liga diferente</p>
            </div>
        `;
        return;
    }
    
    const teamsHTML = teams.map(team => {
        const isFavorited = favorites.some(fav => fav.id === team.id);
        
        return `
            <div class="team-card" data-id="${team.id}">
                <div class="team-header">
                    <h3 class="team-name">${team.name}</h3>
                    <div class="team-country">
                        <i class="fas fa-flag"></i> ${team.country}
                    </div>
                </div>
                <div class="team-body">
                    <div class="team-league">
                        <i class="fas fa-trophy"></i> ${team.league}
                    </div>
                    <div class="team-stadium">
                        <i class="fas fa-map-marker-alt"></i> ${team.stadium}
                    </div>
                    <div class="team-founded">
                        <i class="fas fa-calendar-alt"></i> Fundado en ${team.founded}
                    </div>
                    <p class="team-description">${team.description}</p>
                    <div class="team-actions">
                        <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" data-id="${team.id}">
                            <i class="${isFavorited ? 'fas' : 'far'} fa-star"></i> 
                            ${isFavorited ? 'En Favoritos' : 'Añadir a Favoritos'}
                        </button>
                        <a href="${team.website}" target="_blank" class="website-btn">
                            <i class="fas fa-external-link-alt"></i> Sitio Web
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    resultsContainer.innerHTML = teamsHTML;
    
    // Agregar eventos a los botones de favoritos
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const teamId = parseInt(this.getAttribute('data-id'));
            toggleFavorite(teamId);
        });
    });
}

// Buscar equipo por nombre
function searchTeam() {
    const searchTerm = teamSearch.value.trim().toLowerCase();
    
    if (!searchTerm) {
        displayTeams(footballTeams);
        return;
    }
    
    const filteredTeams = footballTeams.filter(team => 
        team.name.toLowerCase().includes(searchTerm) || 
        team.league.toLowerCase().includes(searchTerm) ||
        team.country.toLowerCase().includes(searchTerm)
    );
    
    displayTeams(filteredTeams);
}

// Mostrar un equipo aleatorio
function showRandomTeam() {
    const randomIndex = Math.floor(Math.random() * footballTeams.length);
    const randomTeam = footballTeams[randomIndex];
    
    displayTeams([randomTeam]);
    
    // Scroll a la tarjeta del equipo
    setTimeout(() => {
        const teamCard = document.querySelector('.team-card');
        if (teamCard) {
            teamCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
}

// Alternar equipo favorito
function toggleFavorite(teamId) {
    const team = footballTeams.find(t => t.id === teamId);
    const favoriteIndex = favorites.findIndex(fav => fav.id === teamId);
    
    if (favoriteIndex === -1) {
        // Añadir a favoritos
        favorites.push(team);
        showNotification(`${team.name} añadido a favoritos`, 'success');
    } else {
        // Eliminar de favoritos
        favorites.splice(favoriteIndex, 1);
        showNotification(`${team.name} eliminado de favoritos`, 'info');
    }
    
    // Guardar en localStorage
    localStorage.setItem('footballFavorites', JSON.stringify(favorites));
    
    // Actualizar la vista actual
    if (document.querySelector('#inicio').classList.contains('active')) {
        // Si estamos en la vista de inicio, actualizar el botón
        const favoriteBtn = document.querySelector(`.favorite-btn[data-id="${teamId}"]`);
        if (favoriteBtn) {
            const isFavorited = favorites.some(fav => fav.id === teamId);
            favoriteBtn.classList.toggle('favorited', isFavorited);
            favoriteBtn.innerHTML = `
                <i class="${isFavorited ? 'fas' : 'far'} fa-star"></i> 
                ${isFavorited ? 'En Favoritos' : 'Añadir a Favoritos'}
            `;
        }
    } else if (document.querySelector('#favoritos').classList.contains('active')) {
        // Si estamos en la vista de favoritos, actualizar la lista
        displayFavorites();
    }
}

// Mostrar equipos favoritos
function displayFavorites() {
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
            <div class="empty-favorites">
                <i class="far fa-star"></i>
                <h3>No tienes equipos favoritos aún</h3>
                <p>Agrega equipos a tus favoritos desde la sección de Inicio</p>
            </div>
        `;
        return;
    }
    
    const favoritesHTML = favorites.map(team => {
        return `
            <div class="team-card" data-id="${team.id}">
                <div class="team-header">
                    <h3 class="team-name">${team.name}</h3>
                    <div class="team-country">
                        <i class="fas fa-flag"></i> ${team.country}
                    </div>
                </div>
                <div class="team-body">
                    <div class="team-league">
                        <i class="fas fa-trophy"></i> ${team.league}
                    </div>
                    <div class="team-stadium">
                        <i class="fas fa-map-marker-alt"></i> ${team.stadium}
                    </div>
                    <div class="team-founded">
                        <i class="fas fa-calendar-alt"></i> Fundado en ${team.founded}
                    </div>
                    <p class="team-description">${team.description}</p>
                    <div class="team-actions">
                        <button class="favorite-btn favorited" data-id="${team.id}">
                            <i class="fas fa-star"></i> Eliminar de Favoritos
                        </button>
                        <a href="${team.website}" target="_blank" class="website-btn">
                            <i class="fas fa-external-link-alt"></i> Sitio Web
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    favoritesContainer.innerHTML = favoritesHTML;
    
    // Agregar eventos a los botones de favoritos
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const teamId = parseInt(this.getAttribute('data-id'));
            toggleFavorite(teamId);
        });
    });
}

// Mostrar notificaciones
function showNotification(message, type = 'info') {
    // Eliminar notificación existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Crear nueva notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#2ecc71' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Añadir estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);