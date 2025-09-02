import '../css/NavBar.css'
import CartWidgetIcons from './CartWidgetIcons'

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand custom-navbar">
      <div className="container">
        {/* Logo */}
        <div className="navbar-brand">
          <img className="logo-nav" src="./public/identika_w.png" alt="Identika Logo" />
        </div>

        {/* Enlaces de navegación */}
        <div className="navbar-nav mx-auto">
          <a className="nav-link" href="#">Serigrafía</a>
          <a className="nav-link" href="#">Bordado</a>
          <a className="nav-link" href="#">Sublimación</a>
          <a className="nav-link" href="#">Grabado láser</a>
        </div>

        {/* Carrito */}
        <div className="navbar-nav">
          <CartWidgetIcons />
        </div>
      </div>
    </nav>
  )
}

export default NavBar