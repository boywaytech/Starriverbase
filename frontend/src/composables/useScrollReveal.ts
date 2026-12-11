import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * Progressive scroll-reveal observer for marketing/public pages.
 * Automatically reveals elements immediately when IntersectionObserver is unavailable (e.g. SSR/jsdom).
 */
export function useScrollReveal(containerRef: Ref<HTMLElement | null>, selector = 'section') {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const root = containerRef.value
    if (!root) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector))
    if (targets.length === 0) return

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return
    }

    // Keep the first above-the-fold section visible immediately
    const rest = targets.slice(1)
    for (const el of rest) {
      el.classList.add('reveal-section')
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    for (const el of rest) {
      observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })
}
