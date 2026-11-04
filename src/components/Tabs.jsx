export default function Tabs({ active }) {
  return (
    <div className="tabs">
      <a href="#home" className={active === 'home' ? 'on' : ''}>Work</a>
      <a href="#about" className={active === 'about' ? 'on' : ''}>About</a>
    </div>
  )
}
