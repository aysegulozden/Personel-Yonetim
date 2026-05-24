import "./Navbar.css";

function Navbar({ aktifSayfa, setAktifSayfa, favoriSayisi }) {
  return (
    <nav className="navbar">
      <div className="navbar-baslik">
        <h1>Personel Yönetim Paneli</h1>
      </div>

      <div className="navbar-menu">
        <button
          className={aktifSayfa === "anasayfa" ? "menu-btn aktif" : "menu-btn"}
          onClick={() => setAktifSayfa("anasayfa")}
        >
          Tüm Personel
        </button>
        <button
          className={aktifSayfa === "favoriler" ? "menu-btn aktif" : "menu-btn"}
          onClick={() => setAktifSayfa("favoriler")}
        >
          Favoriler ({favoriSayisi})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
