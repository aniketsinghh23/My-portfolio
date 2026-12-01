/*=============== HOME SPLIT TEXT ===============*/
if (typeof anime !== 'undefined') {
   const { animate, text, stagger } = anime

   const { chars: chars1 } = text.split('.home__profession-1', { chars: true })
   const { chars: chars2 } = text.split('.home__profession-2', { chars: true })

   animate(chars1, {
      y: [
         { to: ['100%', '0%'] },
         { to: '-100%', delay: 4000, ease: 'in(3)' }
      ],
      duration: 900,
      ease: 'out(3)',
      delay: stagger(80),
      loop: true,
   })

   animate(chars2, {
      y: [
         { to: ['100%', '0%'] },
         { to: '-100%', delay: 4000, ease: 'in(3)' }
      ],
      duration: 900,
      ease: 'out(3)',
      delay: stagger(80),
      loop: true,
   })
}

/*=============== SWIPER PROJECTS ===============*/
if (typeof Swiper !== 'undefined') {
   const swiperProjects = new Swiper('.projects__swiper', {
      loop: true,
      spaceBetween: 24,
      slidesPerView: 'auto',
      grabCursor: true,
      speed: 600,

      pagination: {
         el: '.swiper-pagination',
         clickable: true,
      },

      autoplay: {
         delay: 3000,
         disableOnInteraction: false,
      },

      breakpoints: {
         540: {
            slidesPerView: 1,
         },
         768: {
            slidesPerView: 2,
         },
         1150: {
            slidesPerView: 3,
            spaceBetween: 32,
         },
      },
   })
}

/*=============== WORK TABS ===============*/
const tabs = document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]')

tabs.forEach((tab) => {
   tab.addEventListener('click', () => {
      const targetSelector = tab.dataset.target,
            targetContent = document.querySelector(targetSelector)

      // Disable all contents and active tabs
      tabContents.forEach((content) => content.classList.remove('work-active'))
      tabs.forEach((t) => t.classList.remove('work-active'))

      // Activate the selected tab and content
      tab.classList.add('work-active')
      if (targetContent) {
         targetContent.classList.add('work-active')
      }
   })
})

/*=============== SERVICES ACCORDION ===============*/
const servicesCards = document.querySelectorAll('.services__card')

servicesCards.forEach((card) => {
   const info = card.querySelector('.services__info')

   if (card.classList.contains('services-open') && info) {
      info.style.height = `${info.scrollHeight}px`
   }

   card.addEventListener('click', () => {
      const isCardOpen = card.classList.contains('services-open')

      servicesCards.forEach((otherCard) => {
         otherCard.classList.replace('services-open', 'services-close')
         const otherInfo = otherCard.querySelector('.services__info')
         if (otherInfo) {
            otherInfo.style.height = '0'
         }
      })

      if (!isCardOpen && info) {
         card.classList.replace('services-close', 'services-open')
         info.style.height = `${info.scrollHeight}px`
      }
   })
})

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/
const tracks = document.querySelectorAll('.testimonials__content')

tracks.forEach((track) => {
   const cards = [...track.children]
   for (const card of cards) {
      track.appendChild(card.cloneNode(true))
   }
})

/*=============== COPY EMAIL IN CONTACT ===============*/
const copyBtn = document.getElementById('contact-btn'),
      copyEmailEl = document.getElementById('contact-email')

if (copyBtn && copyEmailEl) {
   const copyEmail = copyEmailEl.textContent

   copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(copyEmail).then(() => {
         copyBtn.innerHTML = `Email copied <i class="ri-check-line"></i><span class="contact__email" id="contact-email">${copyEmail}</span>`

         setTimeout(() => {
            copyBtn.innerHTML = `Copy email <i class="ri-file-copy-line"></i><span class="contact__email" id="contact-email">${copyEmail}</span>`
         }, 2000)
      })
   })
}

/*=============== CURRENT YEAR OF THE FOOTER ===============*/
const textYear = document.getElementById('footer-year')
if (textYear) {
   textYear.textContent = new Date().getFullYear()
}

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
   const scrollY = window.scrollY

   sections.forEach((current) => {
      const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector(`.nav__menu a[href*="${sectionId}"]`)

      if (sectionsClass) {
         if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link')
         } else {
            sectionsClass.classList.remove('active-link')
         }
      }
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.querySelector('.cursor')
if (cursor) {
   let mouseX = -100,
       mouseY = -100

   const cursorMove = () => {
      cursor.style.left = `${mouseX}px`
      cursor.style.top = `${mouseY}px`
      cursor.style.transform = 'translate(-50%, -50%)'

      requestAnimationFrame(cursorMove)
   }

   document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
   })

   cursorMove()

   /* Hide custom cursor on links */
   const interactiveEls = document.querySelectorAll('a, button, .services__card')

   interactiveEls.forEach((item) => {
      item.addEventListener('mouseover', () => {
         cursor.classList.add('hide-cursor')
      })

      item.addEventListener('mouseleave', () => {
         cursor.classList.remove('hide-cursor')
      })
   })
}

/*=============== SCROLL REVEAL ANIMATION ===============*/
if (typeof ScrollReveal !== 'undefined') {
   const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2000,
      delay: 300,
   })

   sr.reveal(`.home__image, .projects__container, .work__container, .testimonials__container, .contact__container`)
   sr.reveal(`.home__data`, { delay: 900, origin: 'bottom' })
   sr.reveal(`.home__info`, { delay: 1200, origin: 'bottom' })
   sr.reveal(`.home__social, .home__cv`, { delay: 1500 })
   sr.reveal(`.about__data`, { origin: 'left' })
   sr.reveal(`.about__image`, { origin: 'right' })
   sr.reveal(`.services__card`, { interval: 100 })
}
