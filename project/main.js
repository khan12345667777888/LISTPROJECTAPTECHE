var Product = [];
var Line = "All";
var allplace = "finding your location...";

function money(n) {
    return "$" + n.toLocaleString();
}

function findProduct(id) {
    for (let i = 0; i < Product.length; i++) {
        if (Product[i].id == id) {
            return Product[i];
        }
    }
    return null;
}
function makeCard(p) {
    let text = '<div class="card" onclick="openProduct(' + p.id + ')">';
    text = text + '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">';
    text = text + '<h3>' + p.name + '</h3>';
    text = text + '<p>' + p.category + '</p>';
    text = text + '<p class="cprice">' + money(p.price) + '</p>';
    text = text + '<button class="btn small-btn">View Details</button>';
    text = text + '</div>';
    return text;
}
// List ke saare cards bana kar diye gaye box mein lagata hai
function showCards(boxId, list) {
    let text = "";
    for (let i = 0; i < list.length; i++) {
        text = text + makeCard(list[i]);
    }
    if (list.length == 0) {
        text = '<p class="note">No watches found. Try a different name.</p>';
    }
    document.getElementById(boxId).innerHTML = text;
}
function filterProducts() {
    const word = document.getElementById("searchBox").value.toLowerCase();
    let result = [];
    for (let i = 0; i < Product.length; i++) {
        const p = Product[i];
        const nameOk = p.name.toLowerCase().indexOf(word) != -1;
        const lineOk = (Line == "All" || p.category == Line);
        if (nameOk && lineOk) {
            result.push(p);
        }
    }
    showCards("productList", result);
    let word2 = " watches found";
    if (result.length == 1) {
        word2 = " watch found";
    }
    document.getElementById("countText").innerHTML = result.length + word2;
}
function showPrices() {
    const sort = document.getElementById("sortPrice").value;
    const list = Product.slice();
    if (sort == "low") {
        list.sort(function (a, b) { return a.price - b.price; });
    } else if (sort == "high") {
        list.sort(function (a, b) { return b.price - a.price; });
    }
    let text = "";
    for (let i = 0; i < list.length; i++) {
        const p = list[i];
        text = text + '<tr onclick="openProduct(' + p.id + ')">';
        text = text + '<td>' + (i + 1) + '</td>';
        text = text + '<td>' + p.name + '</td>';
        text = text + '<td>' + p.category + '</td>';
        text = text + '<td>' + money(p.price) + '</td>';
        text = text + '</tr>';
    }
    document.getElementById("priceBody").innerHTML = text;
}
function showGallery() {
    let text = "";
    for (let i = 0; i < Product.length; i++) {
        const p = Product[i];
        text = text + '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" onclick="openProduct(' + p.id + ')">';
    }
    document.getElementById("galleryList").innerHTML = text;
}
function openProduct(id) {
    const p = findProduct(id);
    if (p == null) {
        return;
    }
    let text = '<div class="detail">';
    text = text + '<img src="' + p.image + '" alt="' + p.name + '">';
    text = text + '<div><h2>' + p.name + '</h2>';
    text = text + '<p>Line-up: ' + p.category + '</p>';
    text = text + '<p class="price">' + money(p.price) + '</p>';
    text = text + '<p>' + p.description + '</p>';
    text = text + '<button class="btn" onclick="askAbout(' + p.id + ')">Ask About This Watch</button>';
    text = text + '</div></div>';
    document.getElementById("modalBody").innerHTML = text;
    document.getElementById("modal").classList.add("is-open");
    document.body.style.overflow = "hidden";
}
function closeModal() {
    document.getElementById("modal").classList.remove("is-open");
    document.body.style.overflow = "";
}
function askAbout(id) {
    let p = findProduct(id);
    document.getElementById("subject").value = "Question about " + p.name;
    closeModal();
    goTo("contact");
}
function goTo(id) {
    let target = document.getElementById(id);
    if (target == null) {
        return;
    }
    target.scrollIntoView({ behavior: "smooth" });
    document.getElementById("menu").classList.remove("is-open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
}
function setActiveMenu(id) {
    let links = document.querySelectorAll("#menu a");
    for (let i = 0; i < links.length; i++) {
        if (links[i].getAttribute("href") == "#" + id) {
            links[i].classList.add("active");
        } else {
            links[i].classList.remove("active");
        }
    }
}
function checkScroll() {
    let sections = document.getElementsByClassName("page");
    let position = window.scrollY + 140;
    let current = "home";
    for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= position) {
            current = sections[i].id;
        }
    }
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
        current = "contact";
    }
    setActiveMenu(current);

    let fades = document.getElementsByClassName("fade");
    for (let j = 0; j < fades.length; j++) {
        let top = fades[j].getBoundingClientRect().top;
        if (top < window.innerHeight - 60) {
            fades[j].classList.add("is-visible");
        }
    }

    let topBtn = document.getElementById("topBtn");
    if (window.scrollY > 500) {
        topBtn.classList.add("is-visible");
    } else {
        topBtn.classList.remove("is-visible");
    }
}
function countVisitor() {
    let count = localStorage.getItem("albertoVisits");
    if (count == null) {
        count = 0;
    }
    count = Number(count) + 1;
    localStorage.setItem("albertoVisits", count);
    document.getElementById("visitCount").innerHTML = count;
}
function updateTicker() {
    let now = new Date();
    let text = "Date: " + now.toDateString();
    text = text + "   |   Time: " + now.toLocaleTimeString();
    text = text + "   |   Location: " + allplace;
    text = text + "   |   Welcome to Alberto Watch Company, Time Reserved.";
    document.getElementById("tickerText").innerHTML = text;
}
function getLocation() {
    if (!navigator.geolocation) {
        allplace = "not supported by this browser";
        return;
    }
    navigator.geolocation.getCurrentPosition(function (pos) {
        allplace = "Latitude " + pos.coords.latitude.toFixed(2) + ", Longitude " + pos.coords.longitude.toFixed(2);
    }, function () {
        allplace = "location is blocked";
    });
}
function sendForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("formResult");

    if (name == "" || email == "" || message == "") {
        result.className = "bad";
        result.innerHTML = "Please fill your name, email and message.";
    } else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        result.className = "bad";
        result.innerHTML = "Please enter a correct email.";
    } else {
        result.className = "good";
        result.innerHTML = "Thank you " + name + ", your message is sent.";
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("subject").value = "";
        document.getElementById("message").value = "";
    }
}
function loadProducts() {
    fetch("products.json")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            Product = data.products;
            showCards("featuredList", Product.slice(0, 4));
            filterProducts();
            showPrices();
            showGallery();
        })
        .catch(function () {
            let msg = '<p class="note">Sorry, the watches could not be loaded. Please open this site with a local server like Live Server.</p>';
            document.getElementById("featuredList").innerHTML = msg;
            document.getElementById("productList").innerHTML = msg;
            document.getElementById("galleryList").innerHTML = msg;
        });
}
window.onload = function () {
const smoothLinks = document.querySelectorAll("a.scroll-link");
    for (let i = 0; i < smoothLinks.length; i++) {
        smoothLinks[i].onclick = function (e) {
            e.preventDefault();
            goTo(this.getAttribute("href").substring(1));
        };
    }
    document.getElementById("menuBtn").onclick = function () {
        let open = document.getElementById("menu").classList.toggle("is-open");
        this.setAttribute("aria-expanded", open);
    };

    const lineButtons = document.getElementsByClassName("lineup");
    for (let j = 0; j < lineButtons.length; j++) {
        lineButtons[j].onclick = function () {
            Line = this.dataset.line;
            for (let k = 0; k < lineButtons.length; k++) {
                lineButtons[k].classList.remove("active");
            }
            this.classList.add("active");
            filterProducts();
        };
    }

    const questions = document.getElementsByClassName("question");
    for (let q = 0; q < questions.length; q++) {
        questions[q].onclick = function () {
            this.nextElementSibling.classList.toggle("is-open");
        };
    }

    document.getElementById("searchBox").oninput = filterProducts;
    document.getElementById("sortPrice").onchange = showPrices;
    document.getElementById("sendBtn").onclick = sendForm;
    document.getElementById("closeBtn").onclick = closeModal;
    document.getElementById("topBtn").onclick = function () {
        goTo("home");
    };

    document.getElementById("modal").onclick = function (e) {
        if (e.target == this) {
            closeModal();
        }
    };

    document.onkeydown = function (e) {
        if (e.key == "Escape") {
            closeModal();
        }
    };
    
    window.onscroll = checkScroll;
    countVisitor();
    getLocation();
    updateTicker();
    setInterval(updateTicker, 1000);
    loadProducts();
    checkScroll();
};