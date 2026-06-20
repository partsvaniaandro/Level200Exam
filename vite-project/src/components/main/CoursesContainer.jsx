const CoursesContainer = ({ title, description, setDisplayedInfo }) => {
  return (
    <div className="w-[25%] h-[310px] bg-[#1e2a1f]/80 border-solid border-[1px] border-[#3a5e39] rounded-[5px] flex flex-col justify-center items-center gap-[30px] p-[20px] hover:bg-[#3a5e39] ease-in-out duration-100 hover:scale-102 max-lg:h-[auto] max-lg:w-[30%] max-md:w-[80%]">
        <div className="w-[10px] h-[10px] rounded-[100%] bg-[#6cb569]"></div>
        <p className="h-[25px] font-medium text-[#ffffff] text-[22px] text-center max-xl:text-[18px] max-lg:text-[14px] max-md:h-[auto] max-md:text-[26px]">{title}</p>
        <p className="h-[90px] font-light text-[#81a081] text-[14px] text-center opacity-[70%] max-xl:h-[110px] max-xl:text-[13px] max-lg:text-[12px] max-lg:h-[140px] max-md:h-[140px] max-md:text-[16px]">{description}</p>
        <button className="w-[170px] bg-[#8aab8a] text-[#090e0a] p-[5px] pl-[20px] pr-[20px] rounded-[5px] hover:cursor-pointer hover:bg-[#6cb569] ease-in-out duration-300 max-xl:text-[14px] max-md:w-[auto] max-md:text-[16px]" onClick={() => {setDisplayedInfo(title)}}>Learn more</button>
    </div>
  )
}

export default CoursesContainer