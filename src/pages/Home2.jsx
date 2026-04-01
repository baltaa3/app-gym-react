import "./Home2.css";

// (opcional) iconos svg
import homeIcon from "../assets/icons/home.svg";
import menuIcon from "../assets/icons/menu.svg";
import favIcon from "../assets/icons/fav.svg";
import profileIcon from "../assets/icons/user.svg";
import cartIcon from "../assets/icons/cart.svg";


function Home2() {
  return (

    
    <div className="home2-container">

      {/* HEADER */}
      <div className="home2-header">
        <h3 className="logo">Cavosh</h3>

        <div className="header-content">
          <div>
            <h2>Buenos días, usuario</h2>
            <p>
              Tu café: <b>Cavosh Cafe</b>
            </p>
          </div>

          <div className="bell">
            🔔
          </div>
        </div>

        {/* SEARCH */}
        <div className="search-bar">
          <input type="text" placeholder="Buscar" />
          <button>🔍</button>
        </div>
      </div>

      {/* (contenido vacío por ahora) */}
      <div className="content-placeholder"></div>

      {/* NAVBAR */}
      <div className="bottom-nav">
        <div className="nav-item active">
          <img src={homeIcon} alt="home" />
          <span>Inicio</span>
        </div>

        <div className="nav-item">
          <img src={menuIcon} alt="menu" />
          <span>Menú</span>
        </div>

        <div className="nav-item">
          <img src={favIcon} alt="fav" />
          <span>Favoritos</span>
        </div>

        <div className="nav-item">
          <img src={profileIcon} alt="profile" />
          <span>Perfil</span>
        </div>

        <div className="nav-item">
          <img src={cartIcon} alt="cart" />
          <span>Carrito</span>
        </div>
      </div>

    </div>
  );
}

export default Home2;