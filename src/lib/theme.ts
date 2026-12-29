const KEY = 'vespera-theme'

// Runs in <head> before the first paint, so the wrong theme never shows.
export const themeScript = `(function(){try{var t=localStorage.getItem('${KEY}')}catch(e){}if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')})()`

export function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem(KEY, dark ? 'dark' : 'light')
  } catch {
    // The choice then lasts for this page only.
  }
}
