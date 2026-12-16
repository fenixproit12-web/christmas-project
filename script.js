document.querySelectorAll(".nav-link").forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        let section = null;

        if (link.classList.contains("nav-postcard")) {
            section = document.querySelector(".postcard-layout");
        } else if (link.classList.contains("nav-gifts")) {
            section = document.querySelector(".gift-section");
        } else if (link.classList.contains("nav-wishes")) {
            section = document.querySelector(".wishes");
        }

        if (section !== null) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const gifts = [
    { title: "Беспроводные наушники", price: 150, isBought: false, img: "images/headphones.jpg" },
    { title: "Тёплый свитер", price: 80, isBought: false, img: "images/sweater.jpg" },
    { title: "Настольная игра", price: 65, isBought: false, img: "images/boardgame.jpg" },
    { title: "Праздничный набор", price: 55, isBought: false, img: "images/holiday-set.jpg" },
    { title: "Наручные часы", price: 120, isBought: false, img: "images/watch.jpg" },
    { title: "Новый телефон", price: 500, isBought: false, img: "images/phone.jpg" },
    { title: "Кроссовки", price: 100, isBought: false, img: "images/sneakers.jpg" },
    { title: "Игровая приставка", price: 350, isBought: false, img: "images/console.jpg" },
    { title: "Фотоаппарат", price: 250, isBought: false, img: "images/camera.jpg" },
    { title: "Пазл", price: 30, isBought: false, img: "images/puzzle.jpg" },
    { title: "Гитара", price: 180, isBought: false, img: "images/guitar.jpg" },
    { title: "Скейтборд", price: 90, isBought: false, img: "images/skateboard.jpg" },
    { title: "Большой медведь", price: 70, isBought: false, img: "images/teddy.jpg" },
    { title: "Набор для рисования", price: 45, isBought: false, img: "images/art-set.jpg" },
    { title: "Новый рюкзак", price: 85, isBought: false, img: "images/backpack.jpg" },
    { title: "Коробка конфет", price: 25, isBought: false, img: "images/chocolates.jpg" }
];
const maxBudget = 300;
let showUnboughtOnly = false;
const grid = document.querySelector(".gifts-grid");
const progressFill = document.querySelector(".progress-fill");
const progressTitle = document.querySelector(".progress-title");
function renderGifts(giftsToShow) {
    if (giftsToShow === undefined) {
        giftsToShow = gifts;
    }

    let cardsHTML = "";

    for (const gift of giftsToShow) {
        const index = gifts.indexOf(gift);

        let statusClass = "";
        let statusText = "В планах";
        let buttonText = "Отметить купленным";

        if (gift.isBought === true) {
            statusClass = "bought";
            statusText = "✓ Куплено";
            buttonText = "Отменить покупку";
        }

        cardsHTML += `
            <article class="gift-card ${statusClass}">
                <div class="gift-img">
                    <img src="${gift.img}" alt="${gift.title}" loading="lazy">
                </div>
                <h3>${gift.title}</h3>
                <p class="price">${gift.price} BYN</p>
                <span class="badge">${statusText}</span>
                <button onclick="buyGift(${index})">${buttonText}</button>
            </article>
        `;
    }

    if (giftsToShow.length === 0) {
        cardsHTML = '<p class="empty-message">Таких подарков пока нет.</p>';
    }

    grid.innerHTML = cardsHTML;

    updateStatistics();
}
function buyGift(index) {
    if (index >= 0 && index < gifts.length) {
        gifts[index].isBought = !gifts[index].isBought;
        if (showUnboughtOnly === true) {
            showOnlyUnbought();
        } else {
            showAll();
        }
    }
}
function updateStatistics() {
    let boughtPrice = 0;
    let boughtCount = 0;

    for (const gift of gifts) {
        if (gift.isBought === true) {
            boughtCount = boughtCount + 1;
            boughtPrice = boughtPrice + gift.price;
        }
    }

    const totalCount = gifts.length;
    let percent = 0;

    if (totalCount > 0) {
        percent = Math.round(boughtCount / totalCount * 100);
    }

    document.querySelector(".target-total-count").textContent = totalCount;
    document.querySelector(".target-bought-count").textContent = boughtCount;
    document.querySelector(".target-total-price").textContent = boughtPrice + " BYN";

    progressFill.style.width = percent + "%";
    progressTitle.textContent = "Готовность к Новому году: " + percent + "%";

    const budgetMessage = document.querySelector(".target-budget-message");

    if (boughtPrice > maxBudget) {
        budgetMessage.textContent = "Внимание! Бюджет превышен на " +
            (boughtPrice - maxBudget) + " BYN.";
        budgetMessage.classList.add("over-budget");
    } else {
        budgetMessage.textContent = "Бюджет не превышен. Осталось: " +
            (maxBudget - boughtPrice) + " BYN.";
        budgetMessage.classList.remove("over-budget");
    }
}
function showOnlyUnbought() {
    showUnboughtOnly = true;

    const unboughtGifts = gifts.filter(function(gift) {
        return gift.isBought === false;
    });

    renderGifts(unboughtGifts);
}
function showAll() {
    showUnboughtOnly = false;
    renderGifts(gifts);
}
function toggleNightMode() {
    document.body.classList.toggle("night-mode");

    const button = document.querySelector(".target-night-toggle");

    if (document.body.classList.contains("night-mode")) {
        button.textContent = "Дневной свет";
    } else {
        button.textContent = "Включить гирлянды";
    }
}
const predictions = [
    "В новом году тебя ждёт много счастья!",
    "Скоро исполнится одно из твоих желаний!",
    "Тебя ждёт приятный сюрприз!",
    "2027 год принесёт новые знакомства!",
    "Удача будет сопровождать тебя весь год!",
    "Впереди много интересных приключений!",
    "Тебя ждёт успех в учёбе!",
    "В этом году ты найдёшь новое увлечение!",
    "Каждый день будет приносить радость!",
    "Твой год будет наполнен улыбками!",
    "Тебя ждёт незабываемое путешествие!",
    "В новом году сбудется твоя маленькая мечта!",
    "Ты научишься чему-то совершенно новому!",
    "Важная мечта станет на шаг ближе!",
    "Тебя ждёт год ярких впечатлений!"
];
function showPrediction() {
    const randomNumber = Math.floor(Math.random() * predictions.length);
    const predictionText = document.querySelector(".prediction-text");

    predictionText.textContent = predictions[randomNumber];
    predictionText.classList.add("visible");
}
function changePostcardTheme(theme) {
    const preview = document.querySelector(".target-postcard-preview");
    const allowedThemes = ["classic", "winter", "gold"];
    let selectedTheme = "classic";

    if (allowedThemes.includes(theme)) {
        selectedTheme = theme;
    }

    if (preview === null) {
        return;
    }

    preview.classList.remove("classic-theme");
    preview.classList.remove("winter-theme");
    preview.classList.remove("gold-theme");
    preview.classList.add(selectedTheme + "-theme");

    const themeSelect = document.querySelector(".target-postcard-theme");

    if (themeSelect !== null) {
        themeSelect.value = selectedTheme;
    }
}
function updatePostcard() {
    const message = document.querySelector(".target-postcard-message");
    const previewMessage = document.querySelector(".target-preview-message");
    const themeSelect = document.querySelector(".target-postcard-theme");

    if (message !== null && previewMessage !== null) {
        if (message.value.trim() === "") {
            previewMessage.textContent = "Счастья, здоровья и исполнения желаний!";
        } else {
            previewMessage.textContent = message.value.trim();
        }
    }

    if (themeSelect !== null) {
        changePostcardTheme(themeSelect.value);
    }
}
function signPostcard() {
    let name = prompt("Как зовут получателя открытки?");

    if (name === null) {
        return;
    }

    name = name.trim();

    if (name === "") {
        name = "Дорогой друг";
    } else {
        name = name.charAt(0).toUpperCase() + name.slice(1);
    }

    document.querySelector(".target-preview-title").textContent =
        "С Новым 2027 годом, " + name + "!";
}
function drawSecretSanta() {
    const input = document.querySelector(".target-santa-names");
    const result = document.querySelector(".target-santa-result");
    const names = input.value.split(",").map(function(name) {
        return name.trim();
    }).filter(function(name) {
        return name !== "";
    });
    const uniqueNames = [];

    for (const name of names) {
        if (!uniqueNames.includes(name)) {
            uniqueNames.push(name);
        }
    }

    if (uniqueNames.length < 2) {
        result.textContent = "Для жеребьёвки нужно минимум два разных имени.";
        return;
    }

    let receivers = [];
    let validDraw = false;
    while (validDraw === false) {
        receivers = [...uniqueNames];

        for (let i = receivers.length - 1; i > 0; i--) {
            const randomIndex = Math.floor(Math.random() * (i + 1));

            const temp = receivers[i];
            receivers[i] = receivers[randomIndex];
            receivers[randomIndex] = temp;
        }

        validDraw = true;

        for (let i = 0; i < uniqueNames.length; i++) {
            if (uniqueNames[i] === receivers[i]) {
                validDraw = false;
                break;
            }
        }
    }
    let resultHTML = "<h3>Результаты жеребьёвки:</h3><ul>";

    for (let i = 0; i < uniqueNames.length; i++) {
        resultHTML += "<li><strong>" + uniqueNames[i] +
            "</strong> дарит подарок для <strong>" +
            receivers[i] + "</strong></li>";
    }

    resultHTML = resultHTML + "</ul>";
    result.innerHTML = resultHTML;
}
renderGifts();
changePostcardTheme("classic");
