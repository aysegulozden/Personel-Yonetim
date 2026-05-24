import PersonelKart from "./PersonelKart";
import "./PersonelListesi.css";

function PersonelListesi({ personeller, personelleriGetir }) {
  if (personeller.length === 0) {
    return (
      <div className="bos-mesaj">
        <p>Gösterilecek personel bulunamadı.</p>
      </div>
    );
  }

  return (
    <div className="personel-listesi">
      {personeller.map((personel) => (
        <PersonelKart
          key={personel.id}
          personel={personel}
          personelleriGetir={personelleriGetir}
        />
      ))}
    </div>
  );
}

export default PersonelListesi;
