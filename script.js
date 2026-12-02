const places = [
    {
        name: "Kathmandu",
        category: "culture",
        emoji: "🛕",
        color: "linear-gradient(135deg, #c8102e, #f2873a)",
        short: "The capital city, full of ancient temples and busy old streets.",
        season: "October to December, March to May",
        highlights: ["Boudhanath Stupa", "Pashupatinath Temple", "Swayambhunath", "Basantapur Durbar Square"],
        details: "Kathmandu is the capital of Nepal and has seven UNESCO World Heritage Sites inside the valley. Narrow lanes, markets and temples make it the best place to understand Nepali culture."
    },
    {
        name: "Lumbini",
        category: "culture",
        emoji: "☸️",
        color: "linear-gradient(135deg, #e0a526, #f6dc8a)",
        short: "The birthplace of Lord Buddha and a peaceful pilgrimage site.",
        season: "October to March",
        highlights: ["Maya Devi Temple", "Ashoka Pillar", "Sacred Garden", "World Peace Pagoda"],
        details: "Lumbini is where Siddhartha Gautama, later known as Buddha, was born. Monasteries built by many countries stand in the monastic zone around the Sacred Garden."
    },
    {
        name: "Pokhara",
        category: "mountain",
        emoji: "🏞️",
        color: "linear-gradient(135deg, #1f6fb2, #6cc3e8)",
        short: "A lakeside city with a clear view of the Annapurna range.",
        season: "September to November, March to May",
        highlights: ["Phewa Lake boating", "Sarangkot sunrise", "World Peace Stupa", "Paragliding"],
        details: "Pokhara sits beside Phewa Lake with the Annapurna and Machapuchare peaks behind it. It is also the starting point of many popular treks and a great place for adventure sports."
    },
    {
        name: "Upper Mustang",
        category: "mountain",
        emoji: "🏔️",
        color: "linear-gradient(135deg, #8a5a3c, #d9a574)",
        short: "A dry, dusty desert valley with old Tibetan-style villages.",
        season: "March to October",
        highlights: ["Lo Manthang walled city", "Cave monasteries", "Kali Gandaki valley", "Tiji Festival"],
        details: "Mustang lies behind the Himalayas so it gets very little rain. Visitors need a special permit to enter Upper Mustang, and the trip feels like stepping into old Tibet."
    },
    {
        name: "Chitwan",
        category: "wildlife",
        emoji: "🦏",
        color: "linear-gradient(135deg, #2f8f5b, #8fd19e)",
        short: "A jungle national park where you can see rhinos and tigers.",
        season: "October to March",
        highlights: ["Jeep safari", "One-horned rhinoceros", "Bird watching", "Tharu cultural dance"],
        details: "Chitwan National Park is a UNESCO World Heritage Site and home to the one-horned rhino and the Bengal tiger. You can explore it by jeep, canoe or on foot with a guide."
    },
    {
        name: "Bardia",
        category: "wildlife",
        emoji: "🐅",
        color: "linear-gradient(135deg, #3d6b3a, #c5d86d)",
        short: "A quiet, wild national park far from the crowds.",
        season: "October to April",
        highlights: ["Tiger tracking", "Karnali river dolphins", "Wild elephants", "Jungle walks"],
        details: "Bardia National Park is the largest and least crowded park in the Terai. It is one of the best places in Nepal to spot tigers and the rare Gangetic dolphin."
    }
];

const grid = document.getElementById("grid");
const featured = document.getElementById("featured");
const searchBox = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");

let currentCategory = "all";

function showCards(list, container) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p class='empty'>No destination found. Try a different name or category.</p>";
        return;
    }

    list.forEach(function (place) {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML =
            "<div class='card-top' style='background:" + place.color + "'>" + place.emoji + "</div>" +
            "<div class='card-body'>" +
            "<span class='tag'>" + place.category + "</span>" +
            "<h3>" + place.name + "</h3>" +
            "<p>" + place.short + "</p>" +
            "</div>";
        card.addEventListener("click", function () {
            openModal(place);
        });
        container.appendChild(card);
    });
}

function openModal(place) {
    let items = "";
    place.highlights.forEach(function (h) {
        items += "<li>" + h + "</li>";
    });

    modalContent.innerHTML =
        "<h2>" + place.emoji + " " + place.name + "</h2>" +
        "<span class='tag'>" + place.category + "</span>" +
        "<p>" + place.details + "</p>" +
        "<h4>Best time to visit</h4><p>" + place.season + "</p>" +
        "<h4>Highlights</h4><ul>" + items + "</ul>";

    modal.classList.add("open");
}

function closeModal() {
    modal.classList.remove("open");
}

function updateList() {
    const text = searchBox.value.toLowerCase();

    const result = places.filter(function (place) {
        const matchName = place.name.toLowerCase().includes(text);
        const matchCategory = currentCategory === "all" || place.category === currentCategory;
        return matchName && matchCategory;
    });

    showCards(result, grid);
}

if (featured) {
    showCards(places.slice(0, 3), featured);
}

if (grid) {
    showCards(places, grid);

    searchBox.addEventListener("input", updateList);

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterButtons.forEach(function (b) {
                b.classList.remove("active");
            });
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            updateList();
        });
    });
}

if (modal) {
    document.getElementById("close-btn").addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
}

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "Light mode";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "Dark mode";
    }
});

const menuBtn = document.getElementById("menu-btn");
const menuList = document.getElementById("menu-list");

menuBtn.addEventListener("click", function () {
    menuList.classList.toggle("show");
});

const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        let valid = true;

        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("message-error").textContent = "";
        document.getElementById("success").style.display = "none";

        if (name.length < 3) {
            document.getElementById("name-error").textContent = "Please enter your name (at least 3 letters).";
            valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            document.getElementById("email-error").textContent = "Please enter a valid email, like name@example.com.";
            valid = false;
        }

        if (message.length < 10) {
            document.getElementById("message-error").textContent = "Your message must be at least 10 characters.";
            valid = false;
        }

        if (valid) {
            document.getElementById("success").style.display = "block";
            document.getElementById("success").textContent = "Thank you, " + name + ". Your enquiry has been sent.";
            form.reset();
        }
    });
}
