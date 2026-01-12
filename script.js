const words = ["DSA", "Web Development", "Python", "JavaScript", "C++", "C#", "Java", "Machine Learning"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");
const typingSpeed = 120;
const deletingSpeed = 70;
const delayBetweenWords = 0;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingElement.textContent = currentWord.slice(0, charIndex++);
    if (charIndex > currentWord.length) {
      setTimeout(() => isDeleting = true, delayBetweenWords);
    }
  } else {
    typingElement.textContent = currentWord.slice(0, charIndex--);
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(
    typeEffect,
    isDeleting ? deletingSpeed : typingSpeed
  );
}

typeEffect();