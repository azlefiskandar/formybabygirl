document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const answerState = document.getElementById("answerState");
  const bgImages = document.querySelectorAll(".memories-strip img");

  let noClickCount = 0;

  function spawnHeart(x, y) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "💖";
    heart.style.left = `${x - 12}px`;
    heart.style.top = `${y - 12}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1600);
  }

  yesBtn.addEventListener("click", (event) => {
    answerState.classList.add("visible");
    answerState.setAttribute("aria-hidden", "false");

    yesBtn.disabled = true;
    noBtn.disabled = true;
    noBtn.style.opacity = "0.3";

    spawnHeart(event.clientX, event.clientY);
    spawnHeart(window.innerWidth / 2, window.innerHeight / 2 + 40);
  });

  noBtn.addEventListener("click", () => {
    noClickCount++;

    const scale = 1 + noClickCount * 0.18;
    const yesScale = 1 + noClickCount * 0.1;

    yesBtn.style.transform = `scale(${Math.min(yesScale, 2.2)})`;
    noBtn.style.transform = `scale(${Math.min(scale, 2.5)}) rotate(${noClickCount * 2}deg)`;

    if (noClickCount === 1) {
      noBtn.textContent = "Are you suuure? 😏";
    } else if (noClickCount === 2) {
      noBtn.textContent = "Think again, my love 💌";
    } else if (noClickCount === 3) {
      noBtn.textContent = "Wrong button 👀";
    } else if (noClickCount === 4) {
      noBtn.textContent = "This one is broken 😂";
    } else if (noClickCount === 5) {
      noBtn.textContent = "Okay now you HAVE to press Yes 💘";
    } else if (noClickCount >= 6) {
      noBtn.style.pointerEvents = "none";
      noBtn.style.opacity = "0.4";
    }
  });

  // subtle parallax on mouse move to keep background alive
  window.addEventListener("mousemove", (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const dx = (e.clientX - centerX) / centerX;
    const dy = (e.clientY - centerY) / centerY;

    bgImages.forEach((img, index) => {
      const strength = 5 + (index % 3) * 3;
      img.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const answerState = document.getElementById("answerState");
  const bgImages = document.querySelectorAll(".memories-strip img");

  let noClickCount = 0;

  function spawnHeart(x, y) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "💖";
    heart.style.left = `${x - 12}px`;
    heart.style.top = `${y - 12}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1600);
  }

  yesBtn.addEventListener("click", (event) => {
    answerState.classList.add("visible");
    answerState.setAttribute("aria-hidden", "false");

    yesBtn.disabled = true;
    noBtn.disabled = true;
    noBtn.style.opacity = "0.3";

    spawnHeart(event.clientX, event.clientY);
    spawnHeart(window.innerWidth / 2, window.innerHeight / 2 + 40);
  });

  noBtn.addEventListener("click", () => {
    noClickCount++;

    const scale = 1 + noClickCount * 0.18;
    const yesScale = 1 + noClickCount * 0.1;

    yesBtn.style.transform = `scale(${Math.min(yesScale, 2.2)})`;
    noBtn.style.transform = `scale(${Math.min(scale, 2.5)}) rotate(${noClickCount * 2}deg)`;

    if (noClickCount === 1) {
      noBtn.textContent = "Are you suuure? 😏";
    } else if (noClickCount === 2) {
      noBtn.textContent = "Think again, my love 💌";
    } else if (noClickCount === 3) {
      noBtn.textContent = "Wrong button 👀";
    } else if (noClickCount === 4) {
      noBtn.textContent = "This one is broken 😂";
    } else if (noClickCount === 5) {
      noBtn.textContent = "Okay now you HAVE to press Yes 💘";
    } else if (noClickCount >= 6) {
      noBtn.style.pointerEvents = "none";
      noBtn.style.opacity = "0.4";
    }
  });

  // subtle parallax on mouse move to make background feel alive
  window.addEventListener("mousemove", (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const dx = (e.clientX - centerX) / centerX;
    const dy = (e.clientY - centerY) / centerY;

    bgImages.forEach((img, index) => {
      const strength = 4 + (index % 3) * 2;
      img.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const answerState = document.getElementById("answerState");

  let noClickCount = 0;

  function spawnHeart(x, y) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "💖";
    heart.style.left = `${x - 12}px`;
    heart.style.top = `${y - 12}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1600);
  }

  yesBtn.addEventListener("click", (event) => {
    answerState.classList.add("visible");
    answerState.setAttribute("aria-hidden", "false");

    yesBtn.disabled = true;
    noBtn.disabled = true;
    noBtn.style.opacity = "0.3";

    spawnHeart(event.clientX, event.clientY);
    spawnHeart(window.innerWidth / 2, window.innerHeight / 2 + 40);
  });

  noBtn.addEventListener("click", () => {
    noClickCount++;

    const scale = 1 + noClickCount * 0.18;
    const yesScale = 1 + noClickCount * 0.1;

    yesBtn.style.transform = `scale(${Math.min(yesScale, 2.2)})`;
    noBtn.style.transform = `scale(${Math.min(scale, 2.5)}) rotate(${noClickCount * 2}deg)`;

    if (noClickCount === 1) {
      noBtn.textContent = "Are you suuure? 😏";
    } else if (noClickCount === 2) {
      noBtn.textContent = "Think again, my love 💌";
    } else if (noClickCount === 3) {
      noBtn.textContent = "Wrong button 👀";
    } else if (noClickCount === 4) {
      noBtn.textContent = "This one is broken 😂";
    } else if (noClickCount === 5) {
      noBtn.textContent = "Okay now you HAVE to press Yes 💘";
    } else if (noClickCount >= 6) {
      noBtn.style.pointerEvents = "none";
      noBtn.style.opacity = "0.4";
    }
  });
});


