import { useState } from 'react'
import DATA, { CATEGORIES } from './data'
import Navbar from './components/Navbar/Navbar'
import HomePage from './components/HomePage/HomePage'
import DetailPage from './components/DetailPage/DetailPage'

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null)

  const handleSelectItem = (item) => {
    setSelectedItem(item)
    window.scrollTo(0, 0)
  }

  const handleBack = () => {
    setSelectedItem(null)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Navbar
        onLogoClick={handleBack}
        itemCount={DATA.length}
        catCount={CATEGORIES.length}
      />
      {selectedItem
        ? <DetailPage item={selectedItem} onBack={handleBack} />
        : <HomePage onSelectItem={handleSelectItem} />
      }
    </>
  )
}
