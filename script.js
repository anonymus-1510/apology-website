
const steps = [
  {
    message: "I am Sorry",
    sticker: "🐱",
    alt: "A cute cat making a heart",
    yes: "Aww, okay",
    no: "Not Accepted",
    nextYes: "success",
    nextNo: 1
  },
  {
    message: "Pleaseeeeeee",
    sticker: "🐷",
    alt: "A cute pleading pig",
    yes: "Okay okay Fine",
    no: "No",
    nextYes: 2,
    nextNo: 2
  },
  {
    message: "Flowers for you",
    sticker: "💐",
    alt: "Flowers",
    yes: "Aww, thankyou, forgiven",
    no: "No",
    nextYes: 3,
    nextNo: 3
  },
  {
    message: "Okay Cake too....",
    sticker: "🐱🎂",
    alt: "A kitten with cake",
    yes: "Cake?! I forgive you",
    no: "Still not enough",
    nextYes: 4,
    nextNo: 4
  },
  {
    message: "Okay I'm leaving now, don't miss me",
    sticker: "🐱🧳",
    alt: "A kitten leaving",
    yes: "Wait, don't go! Forgiven",
    no: "Okay Byeeee",
    nextYes: 5,
    nextNo: 5
  },
  {
    message: "Pleaseeeeeeeee........",
    sticker: "🥺🐱",
    alt: "A pleading kitten",
    yes: "Okay come back, apology accepted",
    no: "Still No",
    nextYes: 6,
    nextNo: 6
  },
  {
    message: "Wanna fight?",
    sticker: "🐰",
    alt: "A cute bunny",
    yes: "Fine fine, forgiven",
    no: "Yes, why not",
    nextYes: 7,
    nextNo: 7
  },
  {
    message: "Okay, I won't do it again",
    sticker: "🐰💗",
    alt: "A sorry bunny",
    yes: "Okay, Accepted",
    no: "NO NO NO",
    nextYes: 8,
    nextNo: 8
  },
  {
    message: "You can't click “No” now, try clicking if you want",
    sticker: "🐵",
    alt: "A monkey making a heart",
    yes: "Fine! forgiven",
    no: "No",
    nextYes: "success",
    nextNo: 8,
    runaway: true
  }
];

const message = document.getElementById("message");
const apologyParagraph = document.getElementById("apologyParagraph");
const sticker = document.getElementById("sticker");
const acceptBtn = document.getElementById("acceptBtn");
const rejectBtn = document.getElementById("rejectBtn");
const card = document.querySelector(".apology-card");

let current = 0;

function renderStep(index) {
  current = index;

  const step = steps[current];

  card.classList.remove("success");
  if (current === 8) {
    apologyParagraph.hidden = false;

    apologyParagraph.textContent = `I'm really sorry. I know that I hurt you, and I hate that I made you sad. You mean so much to me, and my day feels dull without you. And when you're upset with me, I find it difficult to focus on anything. My mind doesn't stay in one place, and I struggle to get my work done. I've been thinking about what happened, and I know and understand where I went wrong. Your happiness matters to me more than me being right. I promise I will listen better, be more careful with my words, and make you smile more than ever. Please give me a chance to fix this. I would do anything to see you smile again, even if it means bribing you with momos! I love you, cutiepatutieee. Shutujiii 💗`;
} else {
    apologyParagraph.hidden = true;
}
  message.textContent = step.message;
  sticker.textContent = step.sticker;
  sticker.setAttribute("aria-label", step.alt);

  acceptBtn.textContent = step.yes;
  rejectBtn.textContent = step.no;

  rejectBtn.style.position = "relative";
  rejectBtn.style.left = "0";
  rejectBtn.style.top = "0";
  rejectBtn.style.transform = "";

  rejectBtn.disabled = false;
  rejectBtn.style.opacity = "1";

  card.style.animation = "none";
  void card.offsetWidth;
  card.style.animation = "";
}

function showSuccess() {
  card.classList.add("success");

  message.textContent =
    "Yayyyy! Thank you for forgiving me";

  sticker.textContent = "💗🥹💗";

  sticker.setAttribute(
    "aria-label",
    "A happy heart"
  );

  acceptBtn.textContent = "You are amazing";
  rejectBtn.textContent = "I forgive you!";

  rejectBtn.disabled = true;
  rejectBtn.style.opacity = ".75";

  acceptBtn.onclick = () => renderStep(0);
}

function advance(target) {
  if (target === "success") {
    showSuccess();
  } else {
    renderStep(target);
  }
}

acceptBtn.addEventListener("click", () => {
  advance(steps[current].nextYes);
});

rejectBtn.addEventListener("click", () => {
  if (steps[current].runaway) {
    dodgeButton();
    return;
  }

  advance(steps[current].nextNo);
});

function dodgeButton() {
  const cardBox = card.getBoundingClientRect();

  const maxX = Math.max(
    0,
    cardBox.width - rejectBtn.offsetWidth
  );

  const x = Math.random() * maxX - maxX / 2;

  rejectBtn.style.transform =
    `translate(${x}px, ${Math.random() * 90 - 45}px)`;
}

rejectBtn.addEventListener("pointerenter", () => {
  if (steps[current].runaway) {
    dodgeButton();
  }
});

renderStep(0);
