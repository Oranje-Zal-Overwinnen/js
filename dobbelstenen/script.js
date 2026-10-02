const button = document.getElementById("rollButton");

button.addEventListener("click", rollDice);

function rollDice() {
  const rolls = [];

  for (let i = 0; i < 8; i++) {
    const worp = Math.floor(Math.random() * 6) + 1;
    rolls.push(worp);
  }

  console.log(rolls);

  const count = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
  };

  for (const worp of rolls) {
    count[worp] = count[worp] + 1;
  }

  console.table(count);

  const countCells = document.getElementsByClassName("count");

  for (const getal in count) {
    const index = Number(getal) - 1;
    countCells[index].textContent = count[getal];
  }
}
