import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { favoriEkle, favoriCikar } from "../redux/favorilerSlice";
import "./PersonelKart.css";

function PersonelKart({ personel, personelleriGetir }) {
  const dispatch = useDispatch();
  const favoriler = useSelector((state) => state.favoriler.favoriler);
  const favoriMi = favoriler.includes(personel.id);

  const [duzenleMod, setDuzenleMod] = useState(false);
  const [form, setForm] = useState({
    ad: personel.ad,
    soyad: personel.soyad,
    departman: personel.departman,
    pozisyon: personel.pozisyon,
    email: personel.email,
    telefon: personel.telefon,
    maas: personel.maas,
  });
  const favoriToggle = () => {
    if (favoriMi) {
      dispatch(favoriCikar(personel.id));
    } else {
      dispatch(favoriEkle(personel.id));
    }
  };

  const personelSil = async () => {
    const onay = window.confirm(
      `${personel.ad} ${personel.soyad} silinsin mi?`
    );
    if (!onay) return;

    try {
      await axios.delete(`http://localhost:3001/personeller/${personel.id}`);
      if (favoriMi) {
        dispatch(favoriCikar(personel.id));
      }
      personelleriGetir();
    } catch (hata) {
      console.log("Silme hatasi:", hata);
      alert("Silme islemi basarisiz oldu.");
    }
  };

  const inputDegisti = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const personelGuncelle = async () => {
    try {
      await axios.put(`http://localhost:3001/personeller/${personel.id}`, {
        ...form,
        id: personel.id,
        maas: Number(form.maas),
      });
      setDuzenleMod(false);
      personelleriGetir();
    } catch (hata) {
      console.log("Guncelleme hatasi:", hata);
      alert("Guncelleme basarisiz.");
    }
  };

  const iptalEt = () => {
    setForm({
      ad: personel.ad,
      soyad: personel.soyad,
      departman: personel.departman,
      pozisyon: personel.pozisyon,
      email: personel.email,
      telefon: personel.telefon,
      maas: personel.maas,
    });
    setDuzenleMod(false);
  };

  if (duzenleMod) {
    return (
      <div className="personel-kart duzenleme">
        <h3>Düzenle</h3>
        <input
          name="ad"
          value={form.ad}
          onChange={inputDegisti}
          placeholder="Ad"
        />
        <input
          name="soyad"
          value={form.soyad}
          onChange={inputDegisti}
          placeholder="Soyad"
        />
        <select
          name="departman"
          value={form.departman}
          onChange={inputDegisti}
        >
          <option value="Yazılım">Yazılım</option>
          <option value="İnsan Kaynakları">İnsan Kaynakları</option>
          <option value="Pazarlama">Pazarlama</option>
          <option value="Muhasebe">Muhasebe</option>
          <option value="Satış">Satış</option>
        </select>
        <input
          name="pozisyon"
          value={form.pozisyon}
          onChange={inputDegisti}
          placeholder="Pozisyon"
        />
        <input
          name="email"
          value={form.email}
          onChange={inputDegisti}
          placeholder="E-posta"
        />
        <input
          name="telefon"
          value={form.telefon}
          onChange={inputDegisti}
          placeholder="Telefon"
        />
        <input
          name="maas"
          type="number"
          value={form.maas}
          onChange={inputDegisti}
          placeholder="Maaş"
        />

        <div className="kart-butonlar">
          <button className="kaydet-btn" onClick={personelGuncelle}>
            Kaydet
          </button>
          <button className="iptal-btn" onClick={iptalEt}>
            İptal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="personel-kart">
      <div className="kart-ust">
        <div className="avatar">
          {personel.ad.charAt(0)}
          {personel.soyad.charAt(0)}
        </div>
        <button
          className={favoriMi ? "favori-btn aktif" : "favori-btn"}
          onClick={favoriToggle}
        >
          {favoriMi ? "★" : "☆"}
        </button>
      </div>

      <h3>
        {personel.ad} {personel.soyad}
      </h3>
      <p className="pozisyon">{personel.pozisyon}</p>

      <div className="bilgi-satiri">
        <span className="etiket">Departman:</span>
        <span>{personel.departman}</span>
      </div>
      <div className="bilgi-satiri">
        <span className="etiket">E-posta:</span>
        <span>{personel.email}</span>
      </div>
      <div className="bilgi-satiri">
        <span className="etiket">Telefon:</span>
        <span>{personel.telefon}</span>
      </div>
      <div className="bilgi-satiri">
        <span className="etiket">Maaş:</span>
        <span>{personel.maas.toLocaleString("tr-TR")} ₺</span>
      </div>

      <div className="kart-butonlar">
        <button
          className="duzenle-btn"
          onClick={() => setDuzenleMod(true)}
        >
          Düzenle
        </button>
        <button className="sil-btn" onClick={personelSil}>
          Sil
        </button>
      </div>
    </div>
  );
}

export default PersonelKart;
