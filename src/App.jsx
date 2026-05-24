import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import Navbar from "./components/Navbar";
import PersonelListesi from "./components/PersonelListesi";
import PersonelEkle from "./components/PersonelEkle";
import Filtre from "./components/Filtre";
import "./App.css";

function App() {
  const [personeller, setPersoneller] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [aktifSayfa, setAktifSayfa] = useState("anasayfa");
  const [secilenDepartman, setSecilenDepartman] = useState("Tümü");
  const [aramaMetni, setAramaMetni] = useState("");

  const favoriler = useSelector((state) => state.favoriler.favoriler);

  const personelleriGetir = async () => {
    try {
      setYukleniyor(true);
      const cevap = await axios.get("http://localhost:3001/personeller");
      setPersoneller(cevap.data);
    } catch (hata) {
      console.log("Veri cekme hatasi:", hata);
      alert(
        "Sunucudan veri alinamadi. json-server'in calistigindan emin ol (npm run server)."
      );
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    personelleriGetir();
  }, []);

  let gosterilecekler = personeller;

  if (aktifSayfa === "favoriler") {
    gosterilecekler = gosterilecekler.filter((p) => favoriler.includes(p.id));
  }

  if (secilenDepartman !== "Tümü") {
    gosterilecekler = gosterilecekler.filter(
      (p) => p.departman === secilenDepartman
    );
  }

  if (aramaMetni.trim() !== "") {
    const arama = aramaMetni.toLowerCase();
    gosterilecekler = gosterilecekler.filter((p) => {
      const tamAd = `${p.ad} ${p.soyad}`.toLowerCase();
      return tamAd.includes(arama);
    });
  }

  return (
    <div className="app">
      <Navbar
        aktifSayfa={aktifSayfa}
        setAktifSayfa={setAktifSayfa}
        favoriSayisi={favoriler.length}
      />

      <main className="icerik">
        <div className="sayfa-baslik">
          <h2>
            {aktifSayfa === "anasayfa" ? "Tüm Personel" : "Favori Personeller"}
          </h2>
          <span className="toplam">Toplam: {gosterilecekler.length}</span>
        </div>

        {aktifSayfa === "anasayfa" && (
          <PersonelEkle personelleriGetir={personelleriGetir} />
        )}

        <Filtre
          secilenDepartman={secilenDepartman}
          setSecilenDepartman={setSecilenDepartman}
          aramaMetni={aramaMetni}
          setAramaMetni={setAramaMetni}
        />

        {yukleniyor ? (
          <p className="yukleniyor">Yükleniyor...</p>
        ) : (
          <PersonelListesi
            personeller={gosterilecekler}
            personelleriGetir={personelleriGetir}
          />
        )}
      </main>
    </div>
  );
}

export default App;
