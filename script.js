document.addEventListener("DOMContentLoaded", () => {
  const symbols = ["🥃", "🍺", "🍻", "🍷", "🎮", "🎟️"];
  const probabilities = [
    { symbol: "🎟️", prize: "Sconto 10%", chance: 0.02 },
    { symbol: "🎮", prize: "Partita ai giochi", chance: 0.15 },
    { symbol: "🍷", prize: "Calice di vino", chance: 0.10 },
    { symbol: "🍻", prize: "Birra piccola", chance: 0.20 },
    { symbol: "🍺", prize: "Birra media", chance: 0.10 },
    { symbol: "🥃", prize: "Chupito", chance: 0.43 }
  ];

  const reelEls = [document.getElementById("reel1"), document.getElementById("reel2"), document.getElementById("reel3")];
  const spinBtn = document.getElementById("spin-button");
  const resultMessage = document.getElementById("result-message");
  const claimSection = document.getElementById("claim-section");
  const userPhone = document.getElementById("user-phone");
  const claimBtn = document.getElementById("claim-button");
  const whatsappLink = document.getElementById("whatsapp-link");

  const audioSpin = document.getElementById("audio-spin");
  const audioWin = document.getElementById("audio-win");

  function getRandomPrize() {
    const roll = Math.random();
    let acc = 0;
    for (let p of probabilities) {
      acc += p.chance;
      if (roll <= acc) return p;
    }
    return probabilities[probabilities.length - 1]; // fallback
  }

  function spinReels(prizeSymbol, callback) {
    let spins = 20;
    const interval = setInterval(() => {
      for (let reel of reelEls) {
        reel.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      }
      spins--;
      if (spins === 0) {
        clearInterval(interval);
        reelEls.forEach((r, i) => setTimeout(() => r.textContent = prizeSymbol, i * 150));
        setTimeout(callback, 600);
      }
    }, 80);
  }

  spinBtn.addEventListener("click", () => {
    spinBtn.disabled = true;
    resultMessage.textContent = "";
    const prize = getRandomPrize();

    if (audioSpin) audioSpin.play();

    spinReels(prize.symbol, () => {
      if (audioWin) audioWin.play();
      resultMessage.textContent = `Hai vinto: ${prize.prize}!`;
      claimSection.classList.remove("hidden");
    });
  });

  claimBtn.addEventListener("click", () => {
    const phone = userPhone.value.trim();
    if (!phone) return;

    const text = encodeURIComponent(`Ciao! Ho vinto alla slot del District Pub il premio: ${resultMessage.textContent} – Numero: ${phone}`);
    const link = `https://wa.me/393793039278?text=${text}`;
    whatsappLink.href = link;
    whatsappLink.classList.remove("hidden");
  });
});
