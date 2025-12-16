const container = document.getElementById("travelContainer");
const btn = document.getElementById("loadBtn");

// Fake API URL (Public placeholder API)
const API_URL = "https://dummyjson.com/products/category/smartphones";

// Fetch data using async/await
async function loadPlaces() {
    try {
        btn.innerText = "Loading...";
        btn.disabled = true;

        // First API call
        const response = await fetch(API_URL);
        const data = await response.json();

        // Promise chain example
        const formatted = await new Promise(resolve => {
            const places = data.products.map(item => ({
                title: item.title,
                price: item.price,
                image: item.thumbnail
            }));
            setTimeout(() => resolve(places), 600); // simulate delay
        });

        displayPlaces(formatted);

    } catch (error) {
        container.innerHTML = `<p class="error">Failed to load data ❌</p>`;
        console.error("API Error :", error);
    }
}

// DOM update function
function displayPlaces(list) {
    container.innerHTML = list.map(place => `
        <div class="card">
            <img src="${place.image}" alt="${place.title}">
            <h3>${place.title}</h3>
            <p>Price: ₹${place.price}</p>
        </div>
    `).join("");

    btn.innerText = "Load Travel Places";
    btn.disabled = false;
}

btn.addEventListener("click", loadPlaces);
