const header = document.getElementById('siteHeader')
const menuToggle = document.getElementById('menuToggle')
const navLinks = document.getElementById('navLinks')
const contactForm = document.getElementById('contactForm')
const formError = document.getElementById('formError')
const cursorGlow = document.getElementById('cursorGlow')
const parallaxLayers = [...document.querySelectorAll('.parallax-layer')]
const whatsappLinks = [...document.querySelectorAll('[data-whatsapp-link]')]

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const TUIMAGEN_WHATSAPP_NUMBER = '5492281375390'

function setHeaderState() {
  header?.classList.toggle('is-scrolled', window.scrollY > 18)
}

setHeaderState()
window.addEventListener('scroll', () => {
  setHeaderState()
  updateParallaxLayers()
}, { passive: true })

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('is-open') || false
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open')
    menuToggle?.setAttribute('aria-expanded', 'false')
  })
})

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      revealObserver.unobserve(entry.target)
    }
  })
}, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' })

const revealElements = [...document.querySelectorAll('.reveal')]

if (!reducedMotion) {
  revealElements.forEach((element, index) => {
    const rect = element.getBoundingClientRect()
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 85}ms`
    if (rect.top < window.innerHeight && rect.bottom > 0) element.classList.add('is-visible')
    revealObserver.observe(element)
  })
  document.documentElement.classList.add('motion-ok')
}

function updateParallaxLayers() {
  if (reducedMotion || !parallaxLayers.length) return

  parallaxLayers.forEach((layer) => {
    const speed = Number(layer.dataset.parallax || 0.08)
    const rect = layer.parentElement?.getBoundingClientRect()
    if (!rect) return

    const progress = (window.innerHeight * 0.5 - rect.top) / Math.max(window.innerHeight + rect.height, 1)
    const offset = Math.max(-1, Math.min(1, progress)) * speed * 230
    layer.style.transform = `translate3d(0, ${offset}px, 0) rotateX(62deg) rotateZ(42deg)`
  })
}

updateParallaxLayers()

const sections = [...document.querySelectorAll('main section[id]')]
const navItems = [...document.querySelectorAll('.nav-links a')]

function updateActiveSection() {
  const current = sections.reduce((active, section) => {
    return window.scrollY >= section.offsetTop - 160 ? section.id : active
  }, sections[0]?.id || '')

  navItems.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`)
  })
}

updateActiveSection()
window.addEventListener('scroll', updateActiveSection, { passive: true })

window.addEventListener('pointermove', (event) => {
  if (cursorGlow && !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cursorGlow.classList.add('is-visible')
    cursorGlow.style.transform = `translate3d(${event.clientX - 130}px, ${event.clientY - 130}px, 0)`
  }
}, { passive: true })

document.addEventListener('pointerleave', () => {
  cursorGlow?.classList.remove('is-visible')
})

document.querySelectorAll('.depth-card, .portfolio-card, .portfolio-summary, .project-card, .demo-card').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `translateY(-10px) rotateX(${y * -6}deg) rotateY(${x * 7}deg)`
  })

  card.addEventListener('pointerleave', () => {
    card.style.transform = ''
  })
})

document.querySelectorAll('.btn, .project-card a').forEach((item) => {
  item.addEventListener('pointermove', (event) => {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = item.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12
    const y = (event.clientY - rect.top - rect.height / 2) * 0.12
    item.style.transform = `translate3d(${x}px, ${y}px, 0)`
  })

  item.addEventListener('pointerleave', () => {
    item.style.transform = ''
  })
})

function buildWhatsAppUrl(message) {
  const encodedMessage = encodeURIComponent(message)
  // Lleva a la página donde cada persona elige WhatsApp o el chat web, con el mensaje listo.
  const path = window.location.pathname
  const origin = path === '/' || path === '/index.html' ? 'inicio' : path.startsWith('/publicidad-google-ads/') ? 'ads' : 'servicios'
  return `https://tuimagenstudios.com/hablemos/?origen=${origin}&texto=${encodedMessage}`
}

whatsappLinks.forEach((link) => {
  const message = link.dataset.whatsappMessage || 'Hola TUIMAGENSTUDIOS, quiero consultar por un proyecto.'
  link.href = buildWhatsAppUrl(message)
  link.target = '_blank'
  link.rel = 'noopener noreferrer'

  link.addEventListener('click', (event) => {
    if (!TUIMAGEN_WHATSAPP_NUMBER) {
      event.preventDefault()
      formError?.classList.add('show')
      document.getElementById('contact')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  })
})

// El chat admite hasta esta cantidad de caracteres, medidos con .length.
const CONTACT_MESSAGE_LIMIT = 1000
const CONTACT_DRAFT_KEY = 'tuimagen-borrador'

function buildContactMessage({ name, projectType, message, termsVersion, privacyVersion, date }) {
  const version = [...new Set([termsVersion, privacyVersion])].join('/')
  const text = [
    'Hola TUIMAGENSTUDIOS, quiero consultar por un proyecto.',
    `Nombre: ${name.trim()}`,
    `Tipo de proyecto: ${projectType.trim()}`,
    `Mensaje: ${message.trim()}`,
    '',
    `Acepté Términos y Privacidad (${version}, ${date})`
  ].join('\n')
  return { text, remaining: CONTACT_MESSAGE_LIMIT - text.length }
}

function readContactMessage() {
  const fields = contactForm.elements
  return buildContactMessage({
    name: fields.name.value,
    projectType: fields.projectType.value,
    message: fields.message.value,
    termsVersion: fields.aceptaTerminos.value,
    privacyVersion: fields.aceptaPrivacidad.value,
    date: new Date().toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  })
}

const messageCounter = document.getElementById('messageCounter')
const messageStatus = document.getElementById('messageStatus')
const formFallback = document.getElementById('formFallback')
let statusTimer

const countCharacters = (n) => `${n} ${n === 1 ? 'carácter' : 'caracteres'}`

function updateMessageCounter() {
  const { remaining } = readContactMessage()
  const exceeded = remaining < 0
  const label = exceeded
    ? `Te pasaste por ${countCharacters(-remaining)}. Acortá el mensaje para seguir.`
    : remaining === 1 ? 'Te queda 1 carácter' : `Te quedan ${countCharacters(remaining)}`
  messageCounter.textContent = label
  messageCounter.classList.toggle('is-over', exceeded)
  contactForm.elements.message.setAttribute('aria-invalid', String(exceeded))
  // El lector de pantalla se entera cuando la persona deja de escribir, no en cada tecla.
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => { messageStatus.textContent = label }, 900)
}

if (contactForm) {
  updateMessageCounter()
  contactForm.addEventListener('input', updateMessageCounter)
  contactForm.addEventListener('change', updateMessageCounter)
}

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault()

  formFallback.hidden = true
  formError?.classList.remove('show')

  const fields = contactForm.elements
  if (!fields.name.value.trim() || !fields.projectType.value || !fields.message.value.trim() ||
      !fields.aceptaTerminos.checked || !fields.aceptaPrivacidad.checked) {
    contactForm.reportValidity()
    return
  }

  const { text, remaining } = readContactMessage()
  updateMessageCounter()
  if (remaining < 0) {
    fields.message.focus()
    return
  }

  // El mensaje viaja en la memoria de la pestaña, nunca en la dirección.
  try {
    window.sessionStorage.setItem(CONTACT_DRAFT_KEY, text)
  } catch {
    document.getElementById('formFallbackWhatsApp').href =
      `https://wa.me/${TUIMAGEN_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    formFallback.hidden = false
    return
  }
  window.location.assign('/hablemos/#mensaje')
})
