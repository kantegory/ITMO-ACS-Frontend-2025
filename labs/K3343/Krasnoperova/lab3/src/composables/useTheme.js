import { ref, onMounted, watch } from 'vue'

export function useTheme() {
  const THEMES = {
    LIGHT: 'light',
    DARK: 'dark'
  }

  const currentTheme = ref(THEMES.LIGHT)

  
  const initTheme = () => {
    const savedTheme = localStorage.getItem('siteTheme')
    
    if (savedTheme) {
      setTheme(savedTheme)
    } else {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(systemPrefersDark ? THEMES.DARK : THEMES.LIGHT)
    }
  }

  
  const setTheme = (theme) => {
    currentTheme.value = theme
    
    if (theme === THEMES.DARK) {
      document.documentElement.setAttribute('data-theme', THEMES.DARK)
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
    
    localStorage.setItem('siteTheme', theme)
  }

 
  const toggleTheme = () => {
    const newTheme = currentTheme.value === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT
    setTheme(newTheme)
  }

  
  onMounted(() => {
    initTheme()
    
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('siteTheme')) {
        setTheme(e.matches ? THEMES.DARK : THEMES.LIGHT)
      }
    })
  })

  return {
    currentTheme,
    THEMES,
    toggleTheme,
    setTheme
  }
}