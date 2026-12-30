
let savedTrips = JSON.parse(localStorage.getItem("savedTrips")) || [];
let myTrips = document.querySelector(".empty-trips");
let saveButtons = document.querySelectorAll(".save-btn");
let tripCount = document.querySelector("#tripCount");

saveButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let card = button.parentElement;
        let destination = card.getAttribute("data-destination");
        if (!savedTrips.includes(destination)) {
            savedTrips.push(destination);
        }
        localStorage.setItem("savedTrips", JSON.stringify(savedTrips));
        dispalyTrips();
    });
});

function removeTrip(destination) {
    savedTrips = savedTrips.filter(function(trip) {
        return trip !== destination;
    });
    localStorage.setItem("savedTrips", JSON.stringify(savedTrips));
    dispalyTrips();
}

function dispalyTrips() {
    myTrips.innerHTML = "";
    tripCount.innerHTML = savedTrips.length;
    if (savedTrips.length === 0) {
        myTrips.innerHTML = `
            <p>You haven't saved any trips yet.</p>
            <p>Explore destinations and start planning your next adventure!</p>
        `;
        return;
    }
    savedTrips.forEach(function(trip) {
        myTrips.innerHTML += `
            <p>
                ${trip}
                <button onclick="removeTrip('${trip}')">Remove</button>
            </p>
        `;
    });
}

dispalyTrips();

let searchInput = document.querySelector("#searchInput");
let searchBtn = document.querySelector("#searchBtn");
let searchMessage = document.querySelector("#searchMessage");
searchBtn.addEventListener("click", function() {
    let searchValue = searchInput.value.toLowerCase().trim();
    let destinationCards = document.querySelectorAll(".destination-card");
    let found = false;
    destinationCards.forEach(function(card) {
        let destination = card.getAttribute("data-destination").toLowerCase();
        if (destination === searchValue) {
            card.scrollIntoView({ behavior: "smooth" });
            found = true;
        }
    });

    if (!found) {
        searchMessage.innerHTML = "Destination not found!";
        searchMessage.style.display = "inline-block";
    } else {
        searchMessage.innerHTML = "";
        searchMessage.style.display = "none";
    }
});

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});
