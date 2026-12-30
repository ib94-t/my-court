
/* =====================================
   MY COURT — BASKETBALL COLLECTION
   15 PLAYER CARDS + 5 SPECIAL CARDS
   SEASON 2026 / 2027
   ===================================== */

const players = [
    { name:"AMADOU LE NAIN", position:"POINT GUARD", rating:93, speed:96, dribble:98, shoot:92, defense:85, pass:97, finish:99, physical:83 },
    { name:"NOUHOUM LE ZIN", position:"SHOOTING GUARD", rating:90, speed:91, dribble:89, shoot:94, defense:82, pass:85, finish:91, physical:95 },
    { name:"Teacher", position:"SMALL FORWARD", rating:88, speed:88, dribble:89, shoot:89, defense:84, pass:87, finish:88, physical:90 },
    { name:"Nèguè Kourou", position:"POWER FORWARD", rating:93, speed:90, dribble:94, shoot:90, defense:93, pass:90, finish:92, physical:99 },
    { name:"Gabonais", position:"CENTER", rating:86, speed:78, dribble:75, shoot:80, defense:97, pass:83, finish:96, physical:96 },
    { name:"AHMED", position:"POINT GUARD", rating:87, speed:94, dribble:92, shoot:86, defense:80, pass:90, finish:88, physical:82 },
    { name:"Speed Benfo", position:"SHOOTING GUARD", rating:90, speed:99, dribble:91, shoot:93, defense:84, pass:86, finish:90, physical:88 },
    { name:" Medoc Wagué", position:"SMALL FORWARD", rating:87, speed:86, dribble:85, shoot:88, defense:89, pass:84, finish:87, physical:85 },
    { name:"PLAYER 09", position:"POWER FORWARD", rating:90, speed:80, dribble:78, shoot:87, defense:94, pass:85, finish:93, physical:95 },
    { name:"Diaby Boss", position:"CENTER", rating:84, speed:98, dribble:72, shoot:79, defense:92, pass:80, finish:80, physical:89},
    { name:"Moussa", position:"POINT GUARD", rating:92, speed:90, dribble:98, shoot:96, defense:85, pass:99, finish:94, physical:80 },
    { name:"Blonno", position:"SHOOTING GUARD", rating:87, speed:87, dribble:90, shoot:93, defense:76, pass:81, finish:90, physical:82 },
    { name:"Simple Guy", position:"SMALL FORWARD", rating:86, speed:85, dribble:83, shoot:86, defense:87, pass:82, finish:88, physical:86 },
    { name:"CHOU KA BÖ", position:"POINT GUARD", rating:86, speed:85, dribble:76, shoot:83, defense:91, pass:80, finish:90, physical:94 },
    { name:"Flakè", position:"CENTER", rating:80, speed:84, dribble:70, shoot:77, defense:84, pass:79, finish:78, physical:90}
];

/* =====================================
   SPECIAL COLLECTOR CARDS
   ===================================== */

const specialCards = [
    {
        name: "PURPLE LEGEND",
        subtitle: "LEGENDARY EDITION",
        rarity: "ULTRA RARE",
        theme: "special-purple",
        number: "MC 016",
        description: "A legend is never forgotten."
    },
    {
        name: "PINK ELITE",
        subtitle: "ELITE EDITION",
        rarity: "ULTRA RARE",
        theme: "special-pink",
        number: "MC 017",
        description: "Different style. Exceptional talent."
    },
    {
        name: "DIAMOND",
        subtitle: "DIAMOND EDITION",
        rarity: "DIAMOND",
        theme: "special-blue",
        number: "MC 018",
        description: "Shine brighter than the rest."
    },
    {
        name: "EMERALD",
        subtitle: "EMERALD EDITION",
        rarity: "SPECIAL",
        theme: "special-green",
        number: "MC 019",
        description: "A rare force on the court."
    },
  {
    name: "THE MASTER COACH DOUMBIA",
    subtitle: "THE ULTIMATE MIND",
    rarity: "LEGENDARY COACH",
    theme: "special-ultimate",
    number: "MC 020",
    description: "One voice. One vision. One team. He inspires greatness."
}
];

/* =====================================
   ELEMENTS
   ===================================== */

const cardsContainer = document.getElementById("cardsContainer");
const totalPlayers = document.getElementById("total");

if (!cardsContainer) {
    console.error("MY COURT : cardsContainer introuvable.");
} else {

    if (totalPlayers) {
        totalPlayers.textContent = "20";
    }

    /* =====================================
       CARD FLIP
       ===================================== */

    function activateFlip(card, back) {
        function toggleCard() {
            const isFlipped = card.classList.toggle("flipped");

            card.setAttribute("aria-pressed", String(isFlipped));

            const bars = back.querySelectorAll(".bar-progress");

            bars.forEach((bar, i) => {
                bar.style.transitionDelay = isFlipped
                    ? `${i * 55}ms`
                    : "0ms";

                bar.style.width = isFlipped
                    ? `${bar.dataset.value}%`
                    : "0%";
            });
        }

        card.addEventListener("click", toggleCard);

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleCard();
            }
        });
    }

    /* =====================================
       CREATE NORMAL PLAYER CARD
       ===================================== */

    function createPlayerCard(player, index) {
        const photo = `images/photo${index + 1}.jpeg`;

        const card = document.createElement("article");
        card.className = "player-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-pressed", "false");

        const inner = document.createElement("div");
        inner.className = "card-inner";

        const front = document.createElement("div");
        front.className = "card-face card-front";

        const imageFrame = document.createElement("div");
        imageFrame.className = "player-image-frame";

        const image = document.createElement("img");
        image.src = photo;
        image.alt = `Photo de ${player.name}`;
        image.loading = "lazy";
        image.onerror = () => image.classList.add("image-missing");

        imageFrame.appendChild(image);

        const rating = document.createElement("div");
        rating.className = "rating";

        const ratingNumber = document.createElement("strong");
        ratingNumber.textContent = player.rating;

        const ratingLabel = document.createElement("small");
        ratingLabel.textContent = "OVR";

        rating.append(ratingNumber, ratingLabel);

        const info = document.createElement("div");
        info.className = "player-info";

        const name = document.createElement("h3");
        name.textContent = player.name;

        const position = document.createElement("p");
        position.textContent = player.position;

        const hint = document.createElement("span");
        hint.className = "flip-hint";
        hint.textContent = "DISCOVER PLAYER STATS ↻";

        info.append(name, position, hint);
        front.append(imageFrame, rating, info);

        const back = document.createElement("div");
        back.className = "card-face card-back";

        const backHeader = document.createElement("div");
        backHeader.className = "back-header";

        const smallImage = document.createElement("img");
        smallImage.src = photo;
        smallImage.alt = `Portrait de ${player.name}`;

        const details = document.createElement("div");
        details.className = "back-player-details";

        const backName = document.createElement("h3");
        backName.textContent = player.name;

        const backPosition = document.createElement("p");
        backPosition.textContent = player.position;

        const overall = document.createElement("strong");
        overall.textContent = `${player.rating} OVR`;

        details.append(backName, backPosition, overall);
        backHeader.append(smallImage, details);

        const backTitle = document.createElement("div");
        backTitle.className = "back-title";
        backTitle.textContent = "PLAYER ATTRIBUTES";

        back.append(backHeader, backTitle);

        const attributes = [
            ["PACE", player.speed],
            ["DRIBBLING", player.dribble],
            ["SHOOTING", player.shoot],
            ["DEFENSE", player.defense],
            ["PASSING", player.pass],
            ["FINISHING", player.finish],
            ["PHYSICAL", player.physical]
        ];

        attributes.forEach(([label, value]) => {
            const attribute = document.createElement("div");
            attribute.className = "attribute";

            const statLine = document.createElement("div");
            statLine.className = "stat-line";

            const statName = document.createElement("span");
            statName.textContent = label;

            const statValue = document.createElement("b");
            statValue.textContent = value;

            statLine.append(statName, statValue);

            const bar = document.createElement("div");
            bar.className = "bar";

            const progress = document.createElement("div");
            progress.className = "bar-progress";
            progress.style.width = "0%";
            progress.dataset.value = value;

            bar.appendChild(progress);
            attribute.append(statLine, bar);
            back.appendChild(attribute);
        });

        const footer = document.createElement("div");
        footer.className = "back-footer";
        footer.textContent = "MY COURT • PLAYER CARD";

        const backHint = document.createElement("span");
        backHint.className = "flip-hint";
        backHint.textContent = "CLICK TO RETURN ↻";

        back.append(footer, backHint);

        inner.append(front, back);
        card.appendChild(inner);

        activateFlip(card, back);

        return card;
    }

    /* =====================================
       CREATE SPECIAL COLLECTOR CARD
       ===================================== */

    function createSpecialCard(special, index) {
        const photo = `images/photo${index + 16}.jpeg`;

        const card = document.createElement("article");
        card.className = `player-card special-card ${special.theme}`;
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-pressed", "false");
        card.setAttribute("aria-label", `${special.name}, carte collector`);

        const inner = document.createElement("div");
        inner.className = "card-inner";

        // FRONT
        const front = document.createElement("div");
        front.className = "card-face card-front";

        const specialTop = document.createElement("div");
        specialTop.className = "special-top";
        specialTop.textContent = `✦ ${special.rarity} ✦`;

        const number = document.createElement("div");
        number.className = "special-number";
        number.textContent = special.number;

        const imageFrame = document.createElement("div");
        imageFrame.className = "player-image-frame special-image-frame";

        const image = document.createElement("img");
        image.src = photo;
        image.alt = special.name;
        image.loading = "lazy";
        image.onerror = () => image.classList.add("image-missing");

        imageFrame.appendChild(image);

        const info = document.createElement("div");
        info.className = "player-info";

        const name = document.createElement("h3");
        name.textContent = special.name;

        const subtitle = document.createElement("p");
        subtitle.textContent = special.subtitle;

        const hint = document.createElement("span");
        hint.className = "flip-hint";
        hint.textContent = "DISCOVER SPECIAL CARD ✦";

        info.append(name, subtitle, hint);
        front.append(specialTop, number, imageFrame, info);

        // BACK
        const back = document.createElement("div");
        back.className = "card-face card-back special-back";

        const backSymbol = document.createElement("div");
        backSymbol.className = "special-back-symbol";
        backSymbol.textContent = "✦";

        const backName = document.createElement("h2");
        backName.textContent = special.name;

        const backSubtitle = document.createElement("p");
        backSubtitle.textContent = special.subtitle;

        const rarity = document.createElement("div");
        rarity.className = "special-rarity";
        rarity.textContent = special.rarity;

        const description = document.createElement("p");
        description.className = "special-description";
        description.textContent = special.description;

        const backNumber = document.createElement("div");
        backNumber.className = "special-back-number";
        backNumber.textContent = `${special.number} • MY COURT`;

        const backHint = document.createElement("span");
        backHint.className = "flip-hint";
        backHint.textContent = "CLICK TO RETURN ↻";

        back.append(
            backSymbol,
            backName,
            backSubtitle,
            rarity,
            description,
            backNumber,
            backHint
        );

        inner.append(front, back);
        card.appendChild(inner);

        activateFlip(card, back);

        return card;
    }

    /* =====================================
       DISPLAY ALL 20 CARDS
       ===================================== */

    const fragment = document.createDocumentFragment();

    players.forEach((player, index) => {
        fragment.appendChild(createPlayerCard(player, index));
    });

    specialCards.forEach((special, index) => {
        fragment.appendChild(createSpecialCard(special, index));
    });

    cardsContainer.appendChild(fragment);
}
