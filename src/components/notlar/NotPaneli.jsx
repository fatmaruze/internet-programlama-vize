import { useState } from 'react'
import OgrenciFormu from './OgrenciFormu'
import OgrenciListesi from './OgrenciListesi'

function NotPaneli() {
  const [ogrenciler, setOgrenciler] = useState([])

  // yeni öğrenciyi eski diziyi bozmadan yeni bir diziye ekliyoruz
  function ogrenciEkle(ad, not) {
    const yeniOgrenci = {
      id: crypto.randomUUID(),
      ad: ad,
      not: not,
    }
    setOgrenciler([...ogrenciler, yeniOgrenci])
  }

  // filter yeni dizi döndürür, sadece id'si eşleşen kayıt çıkar
  function ogrenciSil(id) {
    setOgrenciler(ogrenciler.filter((ogrenci) => ogrenci.id !== id))
  }

  const ogrenciSayisi = ogrenciler.length

  let ortalama = '—'
  if (ogrenciSayisi > 0) {
    let toplam = 0
    ogrenciler.forEach((ogrenci) => {
      toplam += ogrenci.not
    })
    ortalama = (toplam / ogrenciSayisi).toFixed(2)
  }

  return (
    <section className="panel">
      <h2>Öğrenci Not Takip Paneli</h2>

      <OgrenciFormu onEkle={ogrenciEkle} />

      <div className="ozet">
        <p>
          Öğrenci sayısı: <strong>{ogrenciSayisi}</strong>
        </p>
        <p>
          Ortalama not: <strong>{ortalama}</strong>
        </p>
      </div>

      <OgrenciListesi ogrenciler={ogrenciler} onSil={ogrenciSil} />
    </section>
  )
}

export default NotPaneli
