// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
  });
  
  // Parallax fade effect for hero fade-out
  window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    const fadeOverlay = hero.querySelector('::after'); // pseudo-element is not directly accessible
  
    // // Instead of manipulating ::after, we adjust background position and opacity via scroll
    // const scrollTop = window.scrollY;
    // const fadeElement = hero; // adjust hero background
    // hero.style.backgroundPositionY = `${scrollTop * 0.5}px`;
  
    // Create a manual fade-out effect by adjusting the hero's ::after via a CSS variable
    const fade = Math.max(1 - scrollTop / 300, 0);
    hero.style.setProperty('--fade-opacity', fade);
  });
  
const clientId = 'a05294e0a16b450198dd376daeab349d';
const clientSecret = '5b7bbcc9b14c4e109af8f31537e6c9ee';

const getToken = async () => {

    await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + btoa(clientId + ':' + clientSecret)
            },
            body: 'grant_type=client_credentials'
        })
        .then((resp) => resp.json())
        .then(function (data) {
            let a = data;
            let token = a.access_token;

            fetch("https://api.spotify.com/v1/artists/7c0F4UDa2YnTURNGD8UDDe/albums", {
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': "Bearer " + token
                    }
                })
                .then((resp) => resp.json())
                .then(function (data) {
                    let a = data;
                    for (i = 0; i <= 2; i++) {
                        document.querySelector('.releases').innerHTML += `
            <div class = "recordContainer">
                <a href = "${data.items[i].external_urls.spotify}" target = "_blank">
                    <div class = "image">
                        <img class = "album ${i}" src = "${data.items[i].images[0].url}"/>
                        <img class = "playButton" src = "play.png"/>
                    </div>
                    <div class = "albumTitle ${i}">
                        ${data.items[i].name}
                    </div>
                </a>
            </div>
            `;
                    }
                });

        });
};


getToken();