import { useEffect, useRef } from "react"
import ImageContainer from "../ImageContainer"
import CoursesContainer from "./CoursesContainer"
import DisplayedCourse from "./DisplayedCourse"
import coursesData from "../../coursesData"
const Main = ({ openImage, setHeroDisplay, coursesDisplay, setCoursesDisplay, heroDisplay, displayedInfo, setDisplayedInfo }) => {

    const scrollRef = useRef(null)
    const hasLoaded = useRef(false)

    useEffect(() => {
        if(!hasLoaded.current){
            hasLoaded.current = true
            return
        }
        scrollRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'})
    },[heroDisplay, coursesDisplay])

    useEffect(() => {
        if(displayedInfo){
            document.body.style.overflow = 'hidden'
        } else{
            document.body.style.overflow = 'auto'
        }

        return () => {
            document.body.style.overflow = 'auto'
        }
    },[displayedInfo])
  return (
    <div style={{backgroundImage: `linear-gradient(#1e2a1f 1px, transparent 1px), linear-gradient(90deg, #1e2a1f 1px, transparent 1px)`, backgroundSize: '38px 38px'}} className="bg-[#090e0a] flex flex-col items-start p-[30px] gap-[100px]">
        <div className="w-[100%] flex justify-center items-center">
            <div className="flex justify-center items-center p-[10px] text-[#6cb569] border border-solid border-[#6cb569] rounded-[30px]">
                <p className="font-medium">2026 program now open</p>
            </div>
        </div>

        <div className="w-[100%] flex flex-col justify-center items-center gap-[20px]">
            <div className="text-[56px]/14 text-center max-lg:text-[38px]/10 max-sm:text-[30px]">
                <p className="text-[#ffffff] font-medium">Build skills.</p>
                <p className="text-[#6cb569] font-medium">Shape your future.</p>
            </div>

            <div className="text-center text-[32px] max-lg:text-[22px] max-sm:text-[18px]">
                <p className="text-[#8aab8a]">Expert-let programs designed for real-world impact. <br /> Learn, grow, and earn credentials that matter.</p>
            </div>
        </div>

        {heroDisplay && (
            <div className="w-[100%] h-[400px] flex justify-between items-center max-2xl:flex-col max-2xl:gap-[20px] max-2xl:h-[auto]" ref={scrollRef}>
                <div className="flex flex-col gap-[20px] justify-start">
                    <div className="text-[46px]/14 flex flex-col justify-center mt-[80px] max-2xl:items-center max-lg:text-[32px]/10 max-sm:text-[28px]">
                        <p className="text-[#ffffff] font-medium">Learn by doing.</p>
                        <p className="text-[#6cb569] font-medium">Not just by watching.</p>
                    </div>

                    <div className="text-[22px] max-lg:text-[16px] max-md:text-[14px] max-sm:text-[12px]">
                        <p className="text-[#8aab8a] max-2xl:text-center">Every lesson comes with classwork and a follow-up assignment. <br /> by the time the next lesson starts, what you learned is already part of how you think.</p>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-[20px] max-sm:flex-col">
                    <ImageContainer img='GOA1.jpg' openImage={openImage}/>
                    <ImageContainer img='GOA2.jpg' openImage={openImage}/>
                </div>
            </div>
        )}

        {coursesDisplay && (
            <div className="w-[100%] flex flex-col justify-center items-center gap-[30px]" ref={scrollRef}>
                <div className="w-[100%] flex items-center justify-center gap-[30px] max-md:flex-col">
                    <CoursesContainer title='Web development' description='Learn how to design and build modern websites from the ground up — combining layout, typography, and color to create experiences that look great and work seamlessly.' setDisplayedInfo={setDisplayedInfo}/>
                
                    <CoursesContainer title='Game development' description='Design and build your own games from scratch — learning the logic, mechanics, and creativity behind interactive experiences that players can not put down.' setDisplayedInfo={setDisplayedInfo}/>
                    
                    <CoursesContainer title='Cyber safety' description='Understand how to protect systems, data, and people online — learning the tools and mindset needed to stay one step ahead of digital threats.' setDisplayedInfo={setDisplayedInfo}/>
                </div>

                <div className="w-[100%] flex items-center justify-center gap-[30px] max-md:flex-col">
                    <CoursesContainer title='Graphic design' description='Master the art of visual communication — creating logos, brand identities, and digital artwork that tell stories and leave lasting impressions.' setDisplayedInfo={setDisplayedInfo}/>

                    <CoursesContainer title='Thumbnail engineering' description='Create eye-catching thumbnails and visual hooks that stop the scroll — combining design principles with psychology to drive clicks and engagement.' setDisplayedInfo={setDisplayedInfo}/>
                </div>
            </div>
        )}

        {coursesData.map(course => (
            displayedInfo === course.title && (
                <DisplayedCourse key={course.title} setDisplayedInfo={setDisplayedInfo} {...course}/>
            )
        ))}

        <div className="flex justify-center items-center gap-[30px] w-[100%]">
            <button className="w-[170px] bg-[#8aab8a] text-[#090e0a] p-[5px] pl-[20px] pr-[20px] rounded-[5px] cursor-pointer hover:bg-[#6cb569] ease-in-out duration-300" onClick={() => {
                setHeroDisplay(prev => !prev)
                setCoursesDisplay(prev => !prev)
                setDisplayedInfo(null)
            }}>{coursesDisplay ? 'Home' : 'Browse courses'}</button>
        </div>
    </div>
  )
}

export default Main