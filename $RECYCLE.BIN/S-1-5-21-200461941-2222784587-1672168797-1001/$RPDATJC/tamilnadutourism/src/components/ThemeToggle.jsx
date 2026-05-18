function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-toggle" type="button" onClick={onToggle}>
      <span>{theme === 'light' ? 'Dark' : 'Light'} mode</span>
    </button>
  )
}

export default ThemeToggle
