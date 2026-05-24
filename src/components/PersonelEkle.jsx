import { useState } from "react";
import axios from "axios";
import "./PersonelEkle.css";

function PersonelEkle({ personelleriGetir }) {
  const [form, setForm] = useState({
    ad: "",
    soyad: "",
    departman: "Yazılım",
    pozisyon: "",
    email: "",
    telefon: "",
    maas: "",
  });

  const [acikMi, setAcikMi] = useState(false);

  const inputDegisti = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formuTemizle = () => {
    setForm({
      ad: "",
      soyad: "",
      departman: "Yazılım",
      pozisyon: "",
      email: "",
      telefon: "",
      maas: "",
    });
  };

  const personelEkle = async (e) => {
    e.preventDefault();
    if (
      !form.ad ||
      !form.soyad ||
      !form.pozisyon ||
      !form.email ||
      !form.telefon ||
      !form.maas
    ) {
      alert("Lütfen tüm alanları doldurun!");
      return;
    }

    try {
      await axios.post("http://localhost:3001/personeller", {
        ...form,
        maas: Number(form.maas),
      });
      formuTemizle();
      setAcikMi(false);
      personelleriGetir();
    } catch (hata) {
      console.log("Ekleme hatasi:", hata);
      alert("Personel eklenirken bir hata olustu.");
    }
  };

  return (
    <div className="personel-ekle">
      {!acikMi ? (
        <button className="ac-btn" onClick={() => setAcikMi(true)}>
          + Yeni Personel Ekle
        </button>
      ) : (
        <form className="ekle-form" onSubmit={personelEkle}>
          <h3>Yeni Personel</h3>

          <div className="form-satir">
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
          </div>

          <div className="form-satir">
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
          </div>

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={inputDegisti}
            placeholder="E-posta"
          />

          <div className="form-satir">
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
              placeholder="Maaş (₺)"
            />
          </div>

          <div className="form-butonlar">
            <button type="submit" className="ekle-btn">
              Ekle
            </button>
            <button
              type="button"
              className="iptal-btn"
              onClick={() => {
                setAcikMi(false);
                formuTemizle();
              }}
            >
              Vazgeç
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default PersonelEkle;
