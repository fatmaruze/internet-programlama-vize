import { useState } from 'react'

function OgrenciFormu({ onEkle }) {
  const [ad, setAd] = useState('')
  const [not, setNot] = useState('')
  const [hata, setHata] = useState('')

  function formuGonder(e) {
    e.preventDefault() // sayfa yenilenmesin

    if (ad.trim() === '') {
      setHata('Öğrenci adı boş bırakılamaz.')
      return
    }

    if (not.trim() === '') {
      setHata('Not boş bırakılamaz.')
      return
    }

    const sayiNot = Number(not)

    // 0 geçerli bir not, o yüzden sadece aralık dışını reddediyoruz
    if (isNaN(sayiNot) || sayiNot < 0 || sayiNot > 100) {
      setHata('Not 0 ile 100 arasında olmalıdır.')
      return
    }

    onEkle(ad.trim(), sayiNot)

    // başarılı eklemeden sonra alanları temizle
    setAd('')
    setNot('')
    setHata('')
  }

  return (
    <form className="form" onSubmit={formuGonder}>
      <div className="form-alani">
        <label htmlFor="ogrenciAd">Öğrenci adı</label>
        <input
          id="ogrenciAd"
          type="text"
          value={ad}
          onChange={(e) => setAd(e.target.value)}
          placeholder="Örn: Ali"
        />
      </div>

      <div className="form-alani">
        <label htmlFor="ogrenciNot">Not (0-100)</label>
        <input
          id="ogrenciNot"
          type="number"
          value={not}
          onChange={(e) => setNot(e.target.value)}
          placeholder="Örn: 80"
        />
      </div>

      <button type="submit">Öğrenci Ekle</button>

      {hata && <p className="hata">{hata}</p>}
    </form>
  )
}

export default OgrenciFormu
