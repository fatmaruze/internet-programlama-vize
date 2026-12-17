import { useState } from 'react'

function GorevFormu({ onEkle }) {
  const [baslik, setBaslik] = useState('')
  const [hata, setHata] = useState('')

  function formuGonder(e) {
    e.preventDefault()

    // sadece boşluklardan oluşan başlık kabul edilmiyor
    if (baslik.trim() === '') {
      setHata('Görev başlığı boş olamaz.')
      return
    }

    onEkle(baslik.trim())
    setBaslik('')
    setHata('')
  }

  return (
    <form className="form" onSubmit={formuGonder}>
      <div className="form-alani">
        <label htmlFor="gorevBaslik">Yeni görev</label>
        <input
          id="gorevBaslik"
          type="text"
          value={baslik}
          onChange={(e) => setBaslik(e.target.value)}
          placeholder="Örn: Ders çalış"
        />
      </div>

      <button type="submit">Ekle</button>

      {hata && <p className="hata">{hata}</p>}
    </form>
  )
}

export default GorevFormu
