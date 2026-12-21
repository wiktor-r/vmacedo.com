(() => {
  const root = document.documentElement
  const key = 'victor-color-mode'
  const filePreview = location.protocol === 'file:'
  let theme = filePreview ? new URL(location.href).searchParams.get('theme') : null
  if (theme !== 'dark' && theme !== 'light') {
    try { theme = localStorage.getItem(key) } catch {}
  }
  root.dataset.theme = theme === 'dark' ? 'dark' : 'light'

  document.addEventListener('DOMContentLoaded', () => {
    const pageNav = document.querySelector('#page-links')
    function moveCursor() {
      if (!pageNav || matchMedia('(min-width: 850px)').matches) return
      const active = pageNav.querySelector('[aria-current="page"]')
      if (!active) return
      pageNav.style.setProperty('--cursor-left', active.offsetLeft + 'px')
      pageNav.style.setProperty('--cursor-width', active.offsetWidth + 'px')
    }
    moveCursor()
    addEventListener('resize', moveCursor)
    const button = document.querySelector('.theme-toggle')
    button.setAttribute('role', 'switch')
    button.removeAttribute('aria-pressed')
    button.title = button.textContent.trim()
    function sync() {
      button.setAttribute('aria-checked', String(root.dataset.theme === 'dark'))
      if (filePreview) {
        for (const link of document.querySelectorAll('header nav a')) {
          const url = new URL(link.href)
          url.searchParams.set('theme', root.dataset.theme)
          link.href = url.href
        }
      }
    }
    button.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem(key, root.dataset.theme) } catch {}
      if (filePreview) {
        const url = new URL(location.href)
        url.searchParams.set('theme', root.dataset.theme)
        try { history.replaceState(null, '', url) } catch {}
      }
      sync()
    }
    sync()
    button.hidden = false
  })
})()
