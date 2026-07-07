export default function Footer() {
  const now = new Date()
  const month = now.toLocaleString('en-US', { month: 'long' })
  const year = now.getFullYear()

  return (
    <footer className="app-footer">
      <i className="bi bi-geo-alt-fill me-1"></i>
      Hanoi, {month} {year}
    </footer>
  )
}
