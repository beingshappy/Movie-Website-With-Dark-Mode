// Sample data for movies and series
const moviesData = [
  {
    id: 1,
    title: "Avengers: Endgame",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 2,
    title: "Spider-Man: No Way Home",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 3,
    title: "The Batman",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 4,
    title: "Top Gun: Maverick",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 5,
    title: "Black Panther",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 6,
    title: "Dune",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 7,
    title: "No Time to Die",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 8,
    title: "Fast & Furious 9",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 9,
    title: "Wonder Woman 1984",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 10,
    title: "Tenet",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 11,
    title: "Joker",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 12,
    title: "Aquaman",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 13,
    title: "Doctor Strange in the Multiverse of Madness",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 14,
    title: "Shang-Chi and the Legend of the Ten Rings",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 15,
    title: "Eternals",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 16,
    title: "Guardians of the Galaxy Vol. 3",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 17,
    title: "The Flash",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 18,
    title: "Thor: Love and Thunder",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 19,
    title: "The Suicide Squad",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 20,
    title: "The Marvels",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 21,
    title: "Deadpool 3",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 22,
    title: "Captain Marvel",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 23,
    title: "Justice League",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 24,
    title: "Iron Man 3",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
]

const seriesData = [
  {
    id: 1,
    title: "Stranger Things",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 2,
    title: "The Witcher",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 3,
    title: "Money Heist",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 4,
    title: "The Crown",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 5,
    title: "Breaking Bad",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 6,
    title: "Game of Thrones",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 7,
    title: "The Mandalorian",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 8,
    title: "Squid Game",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
  {
    id: 9,
    title: "Bridgerton",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: true,
  },
  {
    id: 10,
    title: "The Office",
    image: "https://image.tmdb.org/t/p/original/41dfWUWtg1kUZcJYe6Zk6ewxzMu.jpg",
    premium: false,
  },
]

// Global variables
let currentMoviePage = 1
let currentSeriesPage = 1
const itemsPerPage = window.innerWidth <= 768 ? 6 : 12

// DOM Elements
const hamburger = document.getElementById("hamburger")
const navMenu = document.querySelector(".nav-menu")
const themeToggle = document.getElementById("themeToggle")
const moviesGrid = document.getElementById("moviesGrid")
const seriesGrid = document.getElementById("seriesGrid")
const moviesPagination = document.getElementById("moviesPagination")
const seriesPagination = document.getElementById("seriesPagination")
const contactForm = document.getElementById("contactForm")

// Initialize the website
document.addEventListener("DOMContentLoaded", () => {
  initializeTheme()
  renderMovies()
  renderSeries()
  setupEventListeners()
  animateOnScroll()
})

// Theme Management
function initializeTheme() {
  const savedTheme = localStorage.getItem("theme") || "light"
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme")
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>'
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark-theme")
  const isDark = document.body.classList.contains("dark-theme")

  themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>'
  localStorage.setItem("theme", isDark ? "dark" : "light")

  // Add glow effect
  themeToggle.style.boxShadow = "0 0 20px var(--primary-color)"
  setTimeout(() => {
    themeToggle.style.boxShadow = ""
  }, 300)
}

// Navigation
function toggleMobileMenu() {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
}

function smoothScroll(target) {
  const element = document.querySelector(target)
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  // Close mobile menu if open
  if (navMenu.classList.contains("active")) {
    toggleMobileMenu()
  }
}

// Render Movies
function renderMovies() {
  const startIndex = (currentMoviePage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentMovies = moviesData.slice(startIndex, endIndex)

  moviesGrid.innerHTML = ""

  currentMovies.forEach((movie, index) => {
    const movieCard = createMovieCard(movie)
    movieCard.style.animationDelay = `${index * 0.1}s`
    moviesGrid.appendChild(movieCard)
  })

  renderPagination(moviesData.length, currentMoviePage, moviesPagination, "movies")
}

// Render Series
function renderSeries() {
  const startIndex = (currentSeriesPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentSeries = seriesData.slice(startIndex, endIndex)

  seriesGrid.innerHTML = ""

  currentSeries.forEach((series, index) => {
    const seriesCard = createSeriesCard(series)
    seriesCard.style.animationDelay = `${index * 0.1}s`
    seriesGrid.appendChild(seriesCard)
  })

  renderPagination(seriesData.length, currentSeriesPage, seriesPagination, "series")
}

// Create Movie Card
function createMovieCard(movie) {
  const card = document.createElement("div")
  card.className = "movie-card"

  card.innerHTML = `
    <div class="card-image" style="background-image: url('${movie.image}')">
        <div class="card-overlay"></div>
        ${movie.premium ? '<div class="premium-lock"><i class="fas fa-lock"></i></div>' : ""}
    </div>
    <div class="card-content">
        <h3 class="card-title">${movie.title}</h3>
        <div class="resolution-buttons">
            <a class="resolution-btn" href="${movie.download480}" download>480p</a>
            <a class="resolution-btn" href="${movie.download720}" download>720p</a>
            <a class="resolution-btn" href="${movie.download1080}" download>1080p</a>
        </div>
    </div>
  `

  return card
}


// Create Series Card
function createSeriesCard(series) {
  const card = document.createElement("div")
  card.className = "series-card"

  card.innerHTML = `
    <div class="card-image" style="background-image: url('${series.image}')">
        <div class="card-overlay"></div>
        ${series.premium ? '<div class="premium-lock"><i class="fas fa-lock"></i></div>' : ""}
    </div>
    <div class="card-content">
        <h3 class="card-title">${series.title}</h3>
        <div class="resolution-buttons">
            <a class="resolution-btn" href="${series.download480}" download>480p</a>
            <a class="resolution-btn" href="${series.download720}" download>720p</a>
            <a class="resolution-btn" href="${series.download1080}" download>1080p</a>
        </div>
    </div>
  `

  return card
}


// Render Pagination
function renderPagination(totalItems, currentPage, container, type) {
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  container.innerHTML = ""

  // Previous button
  if (currentPage > 1) {
    const prevBtn = document.createElement("button")
    prevBtn.className = "page-btn"
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>'
    prevBtn.onclick = () => changePage(currentPage - 1, type)
    container.appendChild(prevBtn)
  }

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button")
    pageBtn.className = `page-btn ${i === currentPage ? "active" : ""}`
    pageBtn.textContent = i
    pageBtn.onclick = () => changePage(i, type)
    container.appendChild(pageBtn)
  }

  // Next button
  if (currentPage < totalPages) {
    const nextBtn = document.createElement("button")
    nextBtn.className = "page-btn"
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>'
    nextBtn.onclick = () => changePage(currentPage + 1, type)
    container.appendChild(nextBtn)
  }
}

// Change Page
function changePage(page, type) {
  if (type === "movies") {
    currentMoviePage = page
    renderMovies()
  } else {
    currentSeriesPage = page
    renderSeries()
  }

  // Smooth scroll to section
  const section = document.getElementById(type)
  section.scrollIntoView({ behavior: "smooth", block: "start" })
}

// Play Movie/Series
function playMovie(title, quality) {
  alert(`Playing ${title} in ${quality} quality!`)
}

function playSeries(title, quality) {
  alert(`Playing ${title} in ${quality} quality!`)
}

// Contact Form
function handleContactForm(e) {
  e.preventDefault()

  const formData = new FormData(contactForm)
  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  // Simulate form submission
  alert(`Thank you ${name}! Your message has been sent successfully.`)
  contactForm.reset()
}

// Animation on Scroll
function animateOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    { threshold: 0.1 },
  )

  // Observe all cards
  document.querySelectorAll(".movie-card, .series-card").forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(30px)"
    card.style.transition = "all 0.6s ease"
    observer.observe(card)
  })
}

// Event Listeners
function setupEventListeners() {
  // Theme toggle
  themeToggle.addEventListener("click", toggleTheme)

  // Mobile menu
  hamburger.addEventListener("click", toggleMobileMenu)

  // Navigation links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const target = link.getAttribute("href")
      smoothScroll(target)
    })
  })

  // Hero CTA
  document.querySelector(".hero-cta").addEventListener("click", () => {
    smoothScroll("#movies")
  })

  // Contact form
  contactForm.addEventListener("submit", handleContactForm)

  // Window resize
  window.addEventListener("resize", () => {
    renderMovies()
    renderSeries()
  })

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      if (navMenu.classList.contains("active")) {
        toggleMobileMenu()
      }
    }
  })
}

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroBackground = document.querySelector(".hero-background")
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})
