document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // COUNTDOWN TIMER
  // ==========================================
  const initCountdown = () => {
    const hoursVal = document.getElementById('timer-hours');
    const minutesVal = document.getElementById('timer-minutes');
    const secondsVal = document.getElementById('timer-seconds');
    
    if (!hoursVal || !minutesVal || !secondsVal) return;

    // We store the end time in localStorage to keep it persistent across page reloads.
    // If it doesn't exist, we set it to 23 hours and 42 minutes from now to make it feel natural.
    let countdownEndTime = localStorage.getItem('enem_countdown_end_time');
    
    if (!countdownEndTime) {
      const now = new Date().getTime();
      const targetTime = now + (23 * 60 * 60 * 1000) + (42 * 60 * 1000) + (15 * 1000); // 23h 42m 15s
      localStorage.setItem('enem_countdown_end_time', targetTime);
      countdownEndTime = targetTime;
    } else {
      countdownEndTime = parseInt(countdownEndTime, 10);
    }

    const updateTimer = () => {
      const now = new Date().getTime();
      let distance = countdownEndTime - now;

      // If the countdown is finished, reset it to a new 24h cycle
      if (distance < 0) {
        const newTargetTime = now + (24 * 60 * 60 * 1000);
        localStorage.setItem('enem_countdown_end_time', newTargetTime);
        countdownEndTime = newTargetTime;
        distance = newTargetTime - now;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Format with leading zeros
      hoursVal.textContent = String(hours).padStart(2, '0');
      minutesVal.textContent = String(minutes).padStart(2, '0');
      secondsVal.textContent = String(seconds).padStart(2, '0');
    };

    // Run immediately and then every second
    updateTimer();
    setInterval(updateTimer, 1000);
  };

  // ==========================================
  // FAQ ACCORDION
  // ==========================================
  const initAccordion = () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
      const header = item.querySelector('.faq-header');
      const content = item.querySelector('.faq-content');

      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            otherItem.querySelector('.faq-content').style.maxHeight = null;
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          content.style.maxHeight = null;
        } else {
          item.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  };

  // ==========================================
  // SCROLL REVEAL ANIMATIONS
  // ==========================================
  const initScrollReveal = () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
      const windowHeight = window.innerHeight;
      const revealPoint = 150;

      reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;

        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('active');
        }
      });
    };

    // Run on load and on scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger initial check
  };

  // ==========================================
  // INITIALIZATION
  // ==========================================
  initCountdown();
  initAccordion();
  initScrollReveal();
});
