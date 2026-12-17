import NotPaneli from './components/notlar/NotPaneli'
import GorevPaneli from './components/gorevler/GorevPaneli'

function App() {
  return (
    <main className="uygulama">
      <h1>İnternet Programlama Vize Ödevi</h1>
      <p className="alt-baslik">Fatma Ruze Evlice - 25580094</p>

      {/* İki bölüm birbirinden bağımsız, her birinin kendi state'i var */}
      <NotPaneli />
      <GorevPaneli />
    </main>
  )
}

export default App
