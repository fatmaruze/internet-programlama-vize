import { useState } from 'react'
import GorevFormu from './GorevFormu'
import GorevListesi from './GorevListesi'

function GorevPaneli() {
  const [gorevler, setGorevler] = useState([])
  const [filtre, setFiltre] = useState('tumu') // tumu | aktif | tamamlanan

  function gorevEkle(baslik) {
    const yeniGorev = {
      id: crypto.randomUUID(),
      baslik: baslik,
      tamamlandi: false,
    }
    setGorevler([...gorevler, yeniGorev])
  }

  // sadece tıklanan görevin kopyası değişiyor, diğerleri aynı kalıyor
  function gorevDurumDegistir(id) {
    setGorevler(
      gorevler.map((gorev) =>
        gorev.id === id ? { ...gorev, tamamlandi: !gorev.tamamlandi } : gorev
      )
    )
  }

  function gorevSil(id) {
    setGorevler(gorevler.filter((gorev) => gorev.id !== id))
  }

  // sayaçlar her zaman asıl diziden hesaplanıyor (filtreden bağımsız)
  const toplam = gorevler.length
  const tamamlananSayisi = gorevler.filter((g) => g.tamamlandi).length
  const aktifSayisi = toplam - tamamlananSayisi

  // filtrelenmiş liste sadece ekranda gösterilecek, state'e yazılmıyor
  let gosterilecekGorevler = gorevler
  if (filtre === 'aktif') {
    gosterilecekGorevler = gorevler.filter((g) => !g.tamamlandi)
  } else if (filtre === 'tamamlanan') {
    gosterilecekGorevler = gorevler.filter((g) => g.tamamlandi)
  }

  return (
    <section className="panel">
      <h2>Yapılacak İşler</h2>

      <GorevFormu onEkle={gorevEkle} />

      <div className="ozet">
        <p>
          Toplam: <strong>{toplam}</strong>
        </p>
        <p>
          Aktif: <strong>{aktifSayisi}</strong>
        </p>
        <p>
          Tamamlanan: <strong>{tamamlananSayisi}</strong>
        </p>
      </div>

      <div className="filtreler">
        <button
          className={filtre === 'tumu' ? 'secili' : ''}
          onClick={() => setFiltre('tumu')}
        >
          Tümü
        </button>
        <button
          className={filtre === 'aktif' ? 'secili' : ''}
          onClick={() => setFiltre('aktif')}
        >
          Aktif
        </button>
        <button
          className={filtre === 'tamamlanan' ? 'secili' : ''}
          onClick={() => setFiltre('tamamlanan')}
        >
          Tamamlanan
        </button>
      </div>

      {toplam === 0 ? (
        <p className="bos-mesaj">Henüz görev yok</p>
      ) : gosterilecekGorevler.length === 0 ? (
        <p className="bos-mesaj">Bu filtrede görev yok</p>
      ) : (
        <GorevListesi
          gorevler={gosterilecekGorevler}
          onDurumDegistir={gorevDurumDegistir}
          onSil={gorevSil}
        />
      )}
    </section>
  )
}

export default GorevPaneli
