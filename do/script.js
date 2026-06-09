const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionScreen = document.getElementById('question-screen');
const successScreen = document.getElementById('success-screen');
const heartsContainer = document.getElementById('hearts-container');

// Array of funny messages for the "No" button
const noMessages = [
  "Nggak",
  "Yakin?",
  "Yakin banget?",
  "Coba klik yang satunya 😅",
  "Eits, pikir lagi!",
  "Masa sih nggak?",
  "Aku sedih nih 🥺",
  "Jangan gitu dong...",
  "Kasih kesempatan dong 😭",
  "Aku udah berusaha lho...",
  "Klik 'Iya' aja ya ❤️",
  "Beneran nggak mau?",
  "Aku traktir bakso deh 🍜",
  "Aku janji nggak nyebelin 😆",
  "Sekali aja pencet 'Iya'",
  "Plisss 🥺👉👈",
  "Aku mulai nangis nih 😭",
  "Hati aku retak 💔",
  "Masih nggak mau juga?",
  "Oke... aku coba lagi 😅",
  "Klik 'Iya' aja, yuk ❤️"
];

let messageIndex = 0;
let yesBtnSize = 1;

noBtn.addEventListener('click', handleNoClick);
yesBtn.addEventListener('click', handleYesClick);

function handleNoClick() {
  messageIndex = (messageIndex + 1) % noMessages.length;
  const currentMessage = noMessages[messageIndex];
  noBtn.innerText = currentMessage;

  // Enhance the growth of the Yes button
  const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
  const newSize = currentSize * 1.2; // 20% growth per click
  yesBtn.style.fontSize = `${newSize}px`;
  
  // Make it clearer by increasing padding too
  const currentPadding = parseFloat(window.getComputedStyle(yesBtn).paddingTop);
  yesBtn.style.padding = `${currentPadding * 1.5}px ${currentPadding * 2}px`;

  // Slightly shrink the No button (text)
  const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
  if (noSize > 5) { // Minimum readable size
    noBtn.style.fontSize = `${noSize * 0.9}px`;
  }
}

function handleYesClick() {
  questionScreen.classList.add('hidden');
  successScreen.classList.remove('hidden');
  
  // Start the celebration
  createHearts();
}

function createHearts() {
  const heartCount = 50;
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerHTML = '❤️';
      
      // Random position and animation properties
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = Math.random() * 2 + 3 + 's';
      heart.style.fontSize = Math.random() * 20 + 20 + 'px';
      
      heartsContainer.appendChild(heart);
      
      // Remove heart after animation
      setTimeout(() => {
        heart.remove();
      }, 5000);
    }, i * 100);
  }
  
  // Continue creating hearts
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heartsContainer.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}