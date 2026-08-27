let words = document.querySelectorAll(".word");
words.forEach((word) => {
  let letters = word.textContent.split("");
  word.textContent = "";
  letters.forEach((letter) => {
    let span = document.createElement("span");
    span.textContent = letter;
    span.className = "letter";
    word.append(span);
  });
});
let currentWordIndex = 0;
let maxWordIndex = words.length - 1;
words[currentWordIndex].style.opacity = "1";

let changeText = () => {
  let currentWord = words[currentWordIndex];
  let nextWord =
    currentWordIndex === maxWordIndex ? words[0] : words[currentWordIndex + 1];
  Array.from(currentWord.children).forEach((letter, i) => {
    setTimeout(() => {
      letter.className = "letter out";
    }, i * 80);
  });
  nextWord.style.opacity = "1";
  Array.from(nextWord.children).forEach((letter, i) => {
    letter.className = "letter behind";
    setTimeout(() => {
      letter.className = "letter in";
    }, 340 + i * 80);
  });
  currentWordIndex =
    currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
};
changeText();
setInterval(changeText, 3000);

// Circle skill ---------------------------------------------
const circles = document.querySelectorAll(".circle");
circles.forEach((elem) => {
  var dots = elem.getAttribute("data-dots");
  var marked = elem.getAttribute("data-percent");
  var percent = Math.floor((dots * marked) / 100);
  var points = "";
  var rotate = 360 / dots;

  for (let i = 0; i < dots; i++) {
    points += `<div class="points" style="--i:${i}; --rot:${rotate}deg"></div>`;
  }
  elem.innerHTML = points;

  const pointsMarked = elem.querySelectorAll(".points");
  for (let i = 0; i < percent; i++) {
    pointsMarked[i].classList.add("marked");
  }
});

// Active Menu-------------------------------------------------------
// Active Menu - FIXED
let menuLi = document.querySelectorAll("header ul li a");
let section = document.querySelectorAll("section");

function activeMenu() {
  let scrollY = window.scrollY + 150; // Offset for header height
  
  section.forEach((sec, index) => {
    let sectionTop = sec.offsetTop;
    let sectionHeight = sec.offsetHeight;
    let sectionId = sec.getAttribute("id");
    
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      menuLi.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + sectionId) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", activeMenu);
// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navlist.contains(e.target) && !menuIcon.contains(e.target)) {
    menuIcon.classList.remove("bx-x");
    navlist.classList.remove("open");
  }
});

//Sticky Navbar -----------------------------------------------
const header = document.querySelector("header");
window.addEventListener("scroll", function () {
  header.classList.toggle("sticky", this.window.scrollY > 50);
});

// Parallax ---------------------------------------------------
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show-items");
    } else {
      entry.target.classList.remove("show-items");
    }
  });
});

const scrollScale = document.querySelectorAll('.scroll-scale')
scrollScale.forEach((el)=>observer.observe(el))

const scrollBottom = document.querySelectorAll('.scroll-bottom')
scrollBottom.forEach((el)=>observer.observe(el))

const scrollTop = document.querySelectorAll('.scroll-top')
scrollTop.forEach((el)=>observer.observe(el))

//Toggle icon navbar
let menuIcon = document.querySelector("#menu-icon");
let navlist = document.querySelector(".navlist");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navlist.classList.toggle("open");
};

window.onscroll = () => {
  menuIcon.classList.remove("bx-x");
  navlist.classList.remove("open");
};
//Javascrpt for Filtering purpose: +++++++++++++++++++++++
// Portfolio Filter - FIXED
const filterBtns = document.querySelectorAll('.fillter-buttons button');
const portfolioItems = document.querySelectorAll('.portfolio-gallery .port-box');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active from all
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filterValue = btn.getAttribute('data-filter');
    
    portfolioItems.forEach(item => {
      if (filterValue === 'all' || item.classList.contains(filterValue)) {
        item.style.display = 'block';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 300);
      }
    });
  });
});
//magic button
let timeout = null;
const body = document.body;

document.addEventListener('mousemove', function (e) {
    if (timeout !== null) {
        clearTimeout(timeout);
    }
    createShower(e.clientX, e.clientY);
    timeout = setTimeout(() => {
        startContinuousSparkle(e.clientX, e.clientY);
    }, 500); // Start continuous sparkle if cursor stops for 500ms
});

document.addEventListener('click', function (e) {
    createBurst(e.clientX, e.clientY); // Burst on click
});

function startContinuousSparkle(x, y) {
    const interval = setInterval(() => {
        createSparkle(x, y, false);
    }, 100);

    document.addEventListener('mousemove', () => clearInterval(interval), { once: true });
}

function createShower(x, y) {
    const count = 10; // Number of sparkles to create
    for (let i = 0; i < count; i++) {
        createSparkle(x, y, true);
    }
}

function createSparkle(x, y, isMoving) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle ' + (Math.random() < 0.5 ? 'star' : (Math.random() < 0.5 ? 'square' : 'circle'));
    const size = Math.random() * (isMoving ? 2 : 5) + 2; // Smaller when moving
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${x + (Math.random() * 50 - 25)}px`;
    sparkle.style.top = `${y + (Math.random() * 50 - 25)}px`;
    sparkle.style.background = randomColor();
    body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.style.opacity = 1;
        sparkle.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);

    setTimeout(() => {
        sparkle.style.opacity = 0;
        sparkle.style.transform = 'translate(-50%, -50%) scale(0)';
        setTimeout(() => sparkle.remove(), 1000);
    }, isMoving ? 500 : 1000);
}

function createBurst(x, y) {
    const count = 60; // More sparkles in burst
    for (let i = 0; i < count; i++) {
        createSparkle(x, y, false);
    }
}

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgba(${r}, ${g}, ${b}, ${Math.random().toFixed(2)})`;
}
//about me button animation:
// script.js
document.getElementById('explodeButton').addEventListener('click', function(e) {
  e.preventDefault(); // Prevent default link behavior
  const rect = e.target.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const numParticles = 20;

  for (let i = 0; i < numParticles; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.backgroundColor = 'red';
    particle.style.left = `${x + (Math.random() - 0.5) * 100}px`;
    particle.style.top = `${y + (Math.random() - 0.5) * 100}px`;
    document.body.appendChild(particle);

    // Remove particle after animation
    particle.addEventListener('animationend', () => particle.remove());
  }
});

function createParticle(buttonRect) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  document.body.appendChild(particle);

  const size = Math.floor(Math.random() * 20 + 5);
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;

  const destinationX = (Math.random() - 0.5) * 200;
  const destinationY = (Math.random() - 0.5) * 200;
  const rotation = Math.random() * 520;

  particle.style.position = 'fixed';
  particle.style.top = `${buttonRect.top + buttonRect.height/2 - size/2}px`;
  particle.style.left = `${buttonRect.left + buttonRect.width/2 - size/2}px`;

  particle.style.transform = `translate(${destinationX}px, ${destinationY}px) rotate(${rotation}deg)`;
  particle.style.transition = `transform 800ms ease-out, opacity 800ms`;

  particle.style.opacity = 0;

  setTimeout(() => {
    particle.remove();
  }, 800);
}

function displayThanks() {
  const thanks = document.createElement('div');
  thanks.textContent = "Thanks!";
  thanks.style.position = 'absolute';
  thanks.style.top = '50%';
  thanks.style.left = '50%';
  thanks.style.transform = 'translate(-50%, -50%)';
  thanks.style.fontSize = '2em';
  thanks.style.color = 'blue';
  thanks.style.opacity = 0;
  thanks.style.transition = 'opacity 1s';
  document.body.appendChild(thanks);

  setTimeout(() => {
    thanks.style.opacity = 1;
  }, 800); // Fade in after particles start

  setTimeout(() => {
    thanks.style.opacity = 0;
    setTimeout(() => thanks.remove(), 1000);
  }, 3000); // Fade out after showing
}



// Contact Form with EmailJS
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const btn = this.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  
  btn.innerHTML = 'Sending...';
  btn.disabled = true;
  
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
    .then(() => {
      btn.innerHTML = 'Message Sent!';
      btn.style.background = '#22c55e';
      this.reset();
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, (err) => {
      btn.innerHTML = 'Failed to Send';
      btn.style.background = '#ef4444';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
});

// Back to top visibility
const backTop = document.querySelector('footer a[href="#home"]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backTop.style.opacity = '1';
    backTop.style.visibility = 'visible';
  } else {
    backTop.style.opacity = '0';
    backTop.style.visibility = 'hidden';
  }
});
