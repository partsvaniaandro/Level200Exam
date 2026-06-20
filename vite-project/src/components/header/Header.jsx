const Header = ({ setCoursesDisplay, setHeroDisplay, coursesDisplay, setDisplayedInfo }) => {
  return (
    <div className='bg-[#0f1410] flex justify-between items-center text-[#8aab8a] p-[20px] pl-[50px] pr-[50px]'>
        <img src='GOA.png' className='w-[100px] hover:cursor-pointer' onClick={() => {
          setCoursesDisplay(false)
          setHeroDisplay(true)
        }}/>
        <div className='flex items-center justify-center gap-[20px] font-medium'>
            <button className="cursor-pointer" onClick={() => {
              setHeroDisplay(prev => !prev)
              setCoursesDisplay(prev => !prev)
              setDisplayedInfo(null)
            }}>{coursesDisplay ? 'Home' : 'Courses'}</button> 
        </div>
        <div>
            <a href="https://www.facebook.com/nika11keshelava" target="_blank"><button className='bg-[#6cb569] text-[#090e0a] p-[5px] pl-[15px] pr-[15px] rounded-[5px] hover:cursor-pointer'>Enroll</button></a>
        </div>
    </div>
  )
}

export default Header