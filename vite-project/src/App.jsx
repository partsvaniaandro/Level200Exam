import { useState } from 'react'
import Header from './components/header/Header'
import Main from './components/main/Main'
import Footer from './components/footer/Footer'

function App() {
  const [ImgOverlay, setImgOverlay] = useState(false)
  const [selectedImage, setSelectedImage] = useState('')
  const openImage = (src) => {
    setSelectedImage(src)
    setImgOverlay(true)
  }

  const [heroDisplay, setHeroDisplay] = useState(true)
  const [coursesDisplay, setCoursesDisplay] = useState(false)

  const [displayedInfo, setDisplayedInfo] = useState(null)
  return (
    <div>
      <Header setHeroDisplay={setHeroDisplay} setCoursesDisplay={setCoursesDisplay} coursesDisplay={coursesDisplay} setDisplayedInfo={setDisplayedInfo}/>
      <Main openImage={openImage} setHeroDisplay={setHeroDisplay} setCoursesDisplay={setCoursesDisplay} heroDisplay={heroDisplay} coursesDisplay={coursesDisplay} displayedInfo={displayedInfo} setDisplayedInfo={setDisplayedInfo}/>
      <Footer />
      {ImgOverlay && (
        <div className='overlay-fade w-[100%] h-[100vh] fixed top-0 left-0 bg-[rgba(0,0,0,0.8)] flex justify-center items-center p-[10px]' onClick={() => setImgOverlay(false)}>
          <img src={selectedImage} className='w-[80%]'/>
        </div>
      )}
    </div>
  )
}

export default App
