import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { HowItWorks } from './components/HowItWorks'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { Download } from './components/Download'
import { Footer } from './components/Footer'

export function createApp(root: HTMLElement) {
  root.innerHTML = `
    ${Navbar()}
    <main>
      ${Hero()}
      ${Features()}
      ${HowItWorks()}
      ${Testimonials()}
      ${Pricing()}
      ${Download()}
    </main>
    ${Footer()}
  `

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el)
  })

  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-btn')
  const mobileMenu = document.getElementById('mobile-menu')
  menuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden')
  })

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault()
      const href = anchor.getAttribute('href')
      if (href) {
        const target = document.querySelector(href)
        target?.scrollIntoView({ behavior: 'smooth' })
        mobileMenu?.classList.add('hidden')
      }
    })
  })

  // Navbar scroll effect
  const navbar = document.getElementById('navbar')
  let lastScroll = 0
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY
    if (currentScroll > 50) {
      navbar?.classList.add('glass', 'shadow-sm')
      navbar?.classList.remove('bg-transparent')
    } else {
      navbar?.classList.remove('glass', 'shadow-sm')
      navbar?.classList.add('bg-transparent')
    }
    lastScroll = currentScroll
  })
}
