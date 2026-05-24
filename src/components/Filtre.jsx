import "./Filtre.css";

function Filtre({ secilenDepartman, setSecilenDepartman, aramaMetni, setAramaMetni }) {
  const departmanlar = [
    "Tümü",
    "Yazılım",
    "İnsan Kaynakları",
    "Pazarlama",
    "Muhasebe",
    "Satış",
  ];

  return (
    <div className="filtre">
      <input
        type="text"
        placeholder="Ad veya soyad ile ara..."
        value={aramaMetni}
        onChange={(e) => setAramaMetni(e.target.value)}
        className="arama-input"
      />

      <select
        value={secilenDepartman}
        onChange={(e) => setSecilenDepartman(e.target.value)}
        className="departman-secim"
      >
        {departmanlar.map((dep) => (
          <option key={dep} value={dep}>
            {dep}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filtre;
