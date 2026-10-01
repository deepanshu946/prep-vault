/** Light/dark theme: the student's choice is kept in this browser; with no choice the system setting applies. */
export const isDark = () => {
  const r = document.documentElement
  return r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
}
export function setTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  try { localStorage.setItem('qb-theme', dark ? 'dark' : 'light') } catch {}
}
try { const t = localStorage.getItem('qb-theme'); if (t) document.documentElement.dataset.theme = t } catch {}

