function OgrenciListesi({ ogrenciler, onSil }) {
  if (ogrenciler.length === 0) {
    return <p className="bos-mesaj">Henüz öğrenci eklenmedi</p>
  }

  return (
    <ul className="liste">
      {ogrenciler.map((ogrenci) => (
        <li key={ogrenci.id} className="liste-ogesi">
          <span className="ogrenci-ad">{ogrenci.ad}</span>
          <span className="ogrenci-not">{ogrenci.not}</span>
          <button className="sil-btn" onClick={() => onSil(ogrenci.id)}>
            Sil
          </button>
        </li>
      ))}
    </ul>
  )
}

export default OgrenciListesi
