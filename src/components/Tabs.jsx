export default function Tabs({ active }) {
  return (
    <div className="tabs">
      <a href="#home" className={active === 'home' ? 'on' : ''}><span>UX Work</span></a>
      <a href="#code" className={active === 'code' ? 'on' : ''}><span>Code</span></a>
      <a href="#about" className={active === 'about' ? 'on' : ''}><span>About</span></a>
    </div>
  )
}
