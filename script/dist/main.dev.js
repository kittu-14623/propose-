"use strict";

// Optimized particle creation
function createParticles() {
  var emojis = ['❤️', '🌎', '🌠', '💝', '🌟', '💞'];
  var container = document.body;
  var lastTime = 0;

  function animate(timestamp) {
    if (!lastTime || timestamp - lastTime >= 500) {
      // Reduced frequency
      var particle = document.createElement('div');
      particle.className = 'love-particle';
      particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = Math.random() * 3 + 3 + 's';
      container.appendChild(particle);
      setTimeout(function () {
        return particle.remove();
      }, 6000);
      lastTime = timestamp;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
} // Optimized message animation


var currentMessage = 0;
var messages = document.querySelectorAll('.message');
var finalQuestion = document.querySelector('.final-question');

function showNextMessage() {
  requestAnimationFrame(function () {
    if (currentMessage > 0) {
      messages[currentMessage - 1].classList.add('exit');
    }

    if (currentMessage < messages.length) {
      messages[currentMessage].classList.add('active');
      currentMessage++;
      setTimeout(showNextMessage, 3000);
    } else {
      finalQuestion.style.display = 'block';
      finalQuestion.style.opacity = '1';
    }
  });
} // Button interactions


document.querySelector('.yes-btn').addEventListener('click', function () {
  var celebration = document.querySelector('.celebration');
  celebration.style.display = 'block'; // Optimized heart burst

  requestAnimationFrame(function () {
    for (var i = 0; i < 50; i++) {
      var heart = document.createElement('div');
      heart.className = 'heart-burst';
      heart.textContent = '❤️';
      heart.style.left = Math.random() * 100 + '%';
      heart.style.top = Math.random() * 100 + '%';
      heart.style.animationDelay = Math.random() * 0.5 + 's';
      celebration.appendChild(heart);
    }
  });
  finalQuestion.innerHTML = "<h2>🎉 I love u soooo much bachu 💝</h2>" + "<p>You've made my heart explode with joy!</p>" + "<div style='margin-top: 2rem; font-size: 3rem'>💞🌟</div>";
});
document.querySelector('.no-btn').addEventListener('mouseover', function () {
  var _this = this;

  requestAnimationFrame(function () {
    _this.style.transform = "translate(".concat(Math.random() * 200 - 100, "px, \n            ").concat(Math.random() * 200 - 100, "px)\n            rotate(").concat(Math.random() * 360, "deg)");
    _this.style.transition = 'all 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)';
  });
}); // Initialize

createParticles();
setTimeout(showNextMessage, 1000);
//# sourceMappingURL=main.dev.js.map
