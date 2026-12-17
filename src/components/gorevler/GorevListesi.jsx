function GorevListesi({ gorevler, onDurumDegistir, onSil }) {
  return (
    <ul className="liste">
      {gorevler.map((gorev) => (
        <li key={gorev.id} className="liste-ogesi">
          <label className="gorev-etiket">
            <input
              type="checkbox"
              checked={gorev.tamamlandi}
              onChange={() => onDurumDegistir(gorev.id)}
            />
            <span className={gorev.tamamlandi ? 'tamamlandi' : ''}>
              {gorev.baslik}
            </span>
          </label>
          <button className="sil-btn" onClick={() => onSil(gorev.id)}>
            Sil
          </button>
        </li>
      ))}
    </ul>
  )
}

export default GorevListesi
