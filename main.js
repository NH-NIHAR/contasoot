    class TextScramble {
      constructor(el) {
        this.el = el;
        this.chars = "#$%&*@!?/[]{}+=-";
        this.update = this.update.bind(this);
      }
      setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => (this.resolve = resolve));
        this.queue = [];
        for (let i = 0; i < length; i++) {
          const from = oldText[i] || "";
          const to = newText[i] || "";
          const start = Math.floor(Math.random() * 20);
          const end = start + Math.floor(Math.random() * 20);
          this.queue.push({ from, to, start, end });
        }
        this.frame = 0;
        this.update();
        return promise;
      }
      update() {
        let output = "";
        let complete = 0;
        for (let i = 0, n = this.queue.length; i < n; i++) {
          let { from, to, start, end } = this.queue[i];
          if (this.frame >= end) {
            complete++;
            output += to;
          } else if (this.frame >= start) {
            output += this.chars[Math.floor(Math.random() * this.chars.length)];
          } else {
            output += from;
          }
        }
        this.el.innerText = output;
        if (complete === this.queue.length) {
          this.resolve();
        } else {
          requestAnimationFrame(this.update);
          this.frame++;
        }
      }
    }



 function createRotatingLetters() {
      const futureWord = document.getElementById('future-word');
      const todayWord = document.getElementById('today-word');
      
      const futureText = "FUTURE";
      const todayText = "TODAY";
      
      // Create individual letter elements for FUTURE
      futureText.split('').forEach(letter => {
        const letterSpan = document.createElement('span');
        letterSpan.className = 'rotating-letter';
        letterSpan.textContent = letter;
        futureWord.appendChild(letterSpan);
      });
      
      // Create individual letter elements for TODAY
      todayText.split('').forEach(letter => {
        const letterSpan = document.createElement('span');
        letterSpan.className = 'rotating-letter';
        letterSpan.textContent = letter;
        todayWord.appendChild(letterSpan);
      });
    }

const tl = gsap.timeline();

tl.to(".text_1", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})

.to(".text_1", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})
.to(".text_2", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})

.to(".text_2", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})


.to(".text_3", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_3", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})


.to(".text_4", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_4", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})

.to(".text_5", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_5", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})


.to(".text_6", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_6", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})


.to(".text_7", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_7", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})


.to(".text_8", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_8", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})

.to(".text_9", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_9", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})

.to(".text_10", {
opacity: 1,
duration: 0.2,
ease: "power2.out"
})
.to(".text_10", {
opacity: 0,
duration: 0.2,
ease: "power2.out"
})

.to(".text_11", {
opacity: 1,
duration: 0.1,
ease: "power2.out"
})
.to(".text_11", {
opacity: 0,
duration: 0.1,
ease: "power2.out"
})


.to(".text_12", {
opacity: 1,
duration: 0.1,
ease: "power2.out"
})
.to(".text_12", {
opacity: 0,
duration: 0.1,
ease: "power2.out"
})


.to(".text_13", {
opacity: 1,
duration: 0.1,
ease: "power2.out"
})
.to(".text_13", {
opacity: 0,
duration: 0.1,
ease: "power2.out"
})

.to(".text_14", {
opacity: 1,
duration: 0.1,
ease: "power2.out"
})
.to(".text_14", {
opacity: 0,
duration: 0.1,
ease: "power2.out"
})

.to(".text_15", {
opacity: 1,
duration: 0.1,
ease: "power2.out"
})
.to(".text_15", {
opacity: 0,
duration: 0.1,
ease: "power2.out"
})















.to(".loader", {
 autoAlpha:0,
duration: 0.6,

})
.to(".final-text", { opacity: 1, duration: 0.5, onComplete: startScramble });
  
	$(".scramble").scramble();


function startScramble() {
      const elements = document.querySelectorAll('.scramble');
      let delay = 0;
      elements.forEach((el, i) => {
        const fx = new TextScramble(el);
        setTimeout(() => fx.setText(el.dataset.text), i * 600);
      });
      
     setTimeout(createRotatingLetters, 1800);
    
    }

