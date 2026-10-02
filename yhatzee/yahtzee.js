class Yahtzee {
  constructor() {
    this.stenen = [0, 0, 0, 0, 0];
    this.vast = [false, false, false, false, false];
    this.worpen = 3;
    this.bonusteller = 0;

    this.scorekaart = {
      enen: null,
      tweeen: null,
      drieen: null,
      vieren: null,
      vijven: null,
      zesjes: null,
      drieGelijke: null,
      vierGelijke: null,
      fullHouse: null,
      kleineStraat: null,
      groteStraat: null,
      yahtzee: null,
      kans: null,
    };
  }

  gooiDobbelstenen() {
    if (this.worpen === 0) return;

    for (let i = 0; i < 5; i++) {
      if (!this.vast[i]) {
        this.stenen[i] = Math.floor(Math.random() * 6) + 1;
      }
    }

    this.worpen--;
    console.log(this.stenen);
    return this.stenen;
  }

  zetVast(index) {
    if (this.worpen < 3) {
      this.vast[index] = !this.vast[index];
    }
  }

  berekenHistogram() {
    const histogram = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
    };

    for (const steen of this.stenen) {
      histogram[steen]++;
    }

    return histogram;
  }

  berekenSomVanWaarden() {
    return this.stenen.reduce((som, steen) => som + steen, 0);
  }

  berekenBovenSectie(waarde) {
    return this.stenen.filter((steen) => steen === waarde).length * waarde;
  }

  isYahtzee() {
    return this.stenen[0] !== 0 && new Set(this.stenen).size === 1;
  }

  heeftStraat(lengte) {
    const stenen = new Set(this.stenen);

    if (lengte === 4) {
      return (
        [1, 2, 3, 4].every((x) => stenen.has(x)) ||
        [2, 3, 4, 5].every((x) => stenen.has(x)) ||
        [3, 4, 5, 6].every((x) => stenen.has(x))
      );
    }

    return (
      [1, 2, 3, 4, 5].every((x) => stenen.has(x)) ||
      [2, 3, 4, 5, 6].every((x) => stenen.has(x))
    );
  }

  berekenScore(categorie) {
    const histogram = this.berekenHistogram();
    const aantallen = Object.values(histogram);
    const som = this.berekenSomVanWaarden();

    switch (categorie) {
      case "enen":
        return this.berekenBovenSectie(1);

      case "tweeen":
        return this.berekenBovenSectie(2);

      case "drieen":
        return this.berekenBovenSectie(3);

      case "vieren":
        return this.berekenBovenSectie(4);

      case "vijven":
        return this.berekenBovenSectie(5);

      case "zesjes":
        return this.berekenBovenSectie(6);

      case "drieGelijke":
        return aantallen.some((aantal) => aantal >= 3) ? som : 0;

      case "vierGelijke":
        return aantallen.some((aantal) => aantal >= 4) ? som : 0;

      case "fullHouse":
        return aantallen.includes(3) && aantallen.includes(2) ? 25 : 0;

      case "kleineStraat":
        return this.heeftStraat(4) ? 30 : 0;

      case "groteStraat":
        return this.heeftStraat(5) ? 40 : 0;

      case "yahtzee":
        return this.isYahtzee() ? 50 : 0;

      case "kans":
        return som;

      default:
        return 0;
    }
  }

  schrijfScoreInCategorie(categorie) {
    if (this.scorekaart[categorie] !== null || this.worpen === 3) {
      return false;
    }

    let score = this.berekenScore(categorie);

    // Yahtzee-bonus
    if (this.isYahtzee() && this.scorekaart.yahtzee === 50) {
      this.bonusteller++;

      if (categorie === "fullHouse") {
        score = 25;
      }

      if (categorie === "kleineStraat") {
        score = 30;
      }

      if (categorie === "groteStraat") {
        score = 40;
      }
    }

    this.scorekaart[categorie] = score;
    this.resetRonde();

    return true;
  }

  resetRonde() {
    this.stenen = [0, 0, 0, 0, 0];
    this.vast = [false, false, false, false, false];
    this.worpen = 3;
  }

  berekenBovenTotaal() {
    const categorieen = [
      "enen",
      "tweeen",
      "drieen",
      "vieren",
      "vijven",
      "zesjes",
    ];

    return categorieen.reduce(
      (totaal, categorie) => totaal + (this.scorekaart[categorie] || 0),
      0,
    );
  }

  berekenBovenBonus() {
    return this.berekenBovenTotaal() >= 63 ? 35 : 0;
  }

  berekenOnderTotaal() {
    const categorieen = [
      "drieGelijke",
      "vierGelijke",
      "fullHouse",
      "kleineStraat",
      "groteStraat",
      "yahtzee",
      "kans",
    ];

    const totaal = categorieen.reduce(
      (som, categorie) => som + (this.scorekaart[categorie] || 0),
      0,
    );

    return totaal + this.bonusteller * 100;
  }

  berekenEindScore() {
    return (
      this.berekenBovenTotaal() +
      this.berekenBovenBonus() +
      this.berekenOnderTotaal()
    );
  }

  isSpelAfgelopen() {
    return Object.values(this.scorekaart).every((score) => score !== null);
  }
}

const spel = new Yahtzee();

const gooiKnop = document.getElementById("gooi-knop");
const worpenTeller = document.getElementById("worpen-teller");
const nieuwSpelKnop = document.getElementById("nieuw-spel-knop");
const gameOverBericht = document.getElementById("game-over-bericht");

const dobbelKnoppen = [
  document.getElementById("dobbel-0"),
  document.getElementById("dobbel-1"),
  document.getElementById("dobbel-2"),
  document.getElementById("dobbel-3"),
  document.getElementById("dobbel-4"),
];

function updateDobbelstenen() {
  for (let i = 0; i < 5; i++) {
    dobbelKnoppen[i].textContent = spel.stenen[i] === 0 ? "-" : spel.stenen[i];

    if (spel.vast[i]) {
      dobbelKnoppen[i].style.fontWeight = "bold";
      dobbelKnoppen[i].style.background = "#ccc";
    } else {
      dobbelKnoppen[i].style.fontWeight = "normal";
      dobbelKnoppen[i].style.background = "";
    }
  }

  worpenTeller.textContent = spel.worpen;
  gooiKnop.disabled = spel.worpen === 0;
}

function updateScorekaart() {
  const rijen = document.querySelectorAll("tr[data-cat]");

  rijen.forEach((rij) => {
    const categorie = rij.dataset.cat;
    const scoreCel = rij.querySelector(".score");
    const knop = rij.querySelector(".schrijf-knop");
    const score = spel.scorekaart[categorie];

    if (score !== null) {
      scoreCel.textContent = score;
      scoreCel.style.color = "black";
      scoreCel.style.fontStyle = "normal";
      knop.disabled = true;
    } else if (spel.worpen < 3) {
      scoreCel.textContent = spel.berekenScore(categorie);
      scoreCel.style.color = "#888";
      scoreCel.style.fontStyle = "italic";
      knop.disabled = false;
    } else {
      scoreCel.textContent = "-";
      scoreCel.style.color = "black";
      scoreCel.style.fontStyle = "normal";
      knop.disabled = true;
    }
  });

  document.getElementById("subtotaal-boven").textContent =
    spel.berekenBovenTotaal();

  document.getElementById("bonus-boven").textContent = spel.berekenBovenBonus();

  document.getElementById("yahtzee-bonus-teller").textContent =
    spel.bonusteller;

  document.getElementById("totaal-onder").textContent =
    spel.berekenOnderTotaal();

  document.getElementById("eindscore").textContent = spel.berekenEindScore();

  if (spel.isSpelAfgelopen()) {
    gooiKnop.disabled = true;
    gameOverBericht.style.display = "block";
  }
}

gooiKnop.addEventListener("click", () => {
  spel.gooiDobbelstenen();
  updateDobbelstenen();
  updateScorekaart();
});

dobbelKnoppen.forEach((knop, index) => {
  knop.addEventListener("click", () => {
    spel.zetVast(index);
    updateDobbelstenen();
  });
});

document.querySelectorAll(".schrijf-knop").forEach((knop) => {
  knop.addEventListener("click", (event) => {
    const rij = event.target.closest("tr");
    const categorie = rij.dataset.cat;

    if (spel.schrijfScoreInCategorie(categorie)) {
      updateDobbelstenen();
      updateScorekaart();
    }
  });
});

nieuwSpelKnop.addEventListener("click", () => {
  for (const categorie in spel.scorekaart) {
    spel.scorekaart[categorie] = null;
  }

  spel.bonusteller = 0;
  spel.resetRonde();

  gameOverBericht.style.display = "none";

  updateDobbelstenen();
  updateScorekaart();
});

updateDobbelstenen();
updateScorekaart();
