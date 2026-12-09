const topBar = document.getElementById("top")
const burger = document.getElementById("burger")
const nav = document.getElementById("nav")
const progress = document.getElementById("progress")

burger?.addEventListener("click", () => {
  nav.classList.toggle("open")
})

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"))
})

window.addEventListener(
  "scroll",
  () => {
    const scrolled = window.scrollY > 12
    topBar?.classList.toggle("scrolled", scrolled)

    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    const value = max > 0 ? (window.scrollY / max) * 100 : 0
    if (progress) progress.style.width = `${value}%`
  },
  { passive: true },
)

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in")
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.14 },
)

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
