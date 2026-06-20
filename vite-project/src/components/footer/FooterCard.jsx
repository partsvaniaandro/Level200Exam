const FooterCard = ({ title, description }) => {
  return (
    <div className="w-[30%] h-[170px] bg-[#111a12] border-solid border-[1px] border-[#1e2a1f] rounded-[5px] flex flex-col justify-center items-start gap-[10px] p-[20px] max-xl:h-[190px] max-md:h-[auto] max-sm:w-[80%] max-sm:h-[140px]">
        <div className="w-[10px] h-[10px] rounded-[100%] bg-[#6cb569]"></div>
        <p className="font-medium text-[#ffffff] text-[22px] max-lg:text-[18px]">{title}</p>
        <p className="h-[70px] font-light text-[#81a081] text-[14px] opacity-[70%] max-2xl:h-[100px] max-lg:text-[12px] max-lg:h-[75px] max-md:h-[100px] max-sm:h-[auto]">{description}</p>
    </div>
  )
}

export default FooterCard