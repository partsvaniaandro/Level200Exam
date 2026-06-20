const DisplayedCourse = ({ setDisplayedInfo, title, header, video, price1, price2, price3, discount1, discount2, discount3, timesAWeek1, timesAWeek2, timesAWeek3 }) => {
  return (
    <div className='overlay-fade w-[100%] h-[100vh] fixed top-0 left-0 bg-[rgba(0,0,0,0.8)] flex justify-center items-center text-[#ffffff]' onClick={() => setDisplayedInfo(null)}>
        <div style={{backgroundImage: `linear-gradient(#1e2a1f 1px, transparent 1px), linear-gradient(90deg, #1e2a1f 1px, transparent 1px)`, backgroundSize: '38px 38px'}} className="hide-scrollbar overflow-y-auto w-[50%] max-h-[80vh] bg-[#111a12] rounded-[5px] border border-[#3a5e39] flex flex-col justify-start items-center p-[15px] gap-[20px] max-md:w-[80%] max-sm:w-[90%]" onClick={(e) => {e.stopPropagation()}}>
            <div className="w-[100%] flex justify-center justify-start">
                <div className="flex justify-center items-center p-[5px] text-[#6cb569] border border-solid border-[#6cb569] rounded-[30px]">
                    <p className="font-medium text-[12px]">{title}</p>
                </div>
            </div>

            <div className="w-[100%] flex flex-col justify-center items-center text-center gap-[20px]">
                <p className="text-[38px] font-medium max-md:text-[32px] max-sm:text-[26px]">{title}</p>
                <p className="text-[#6bab8a] max-sm:text-[14px]">{header}</p>
            </div>

            <div className="bg-[#1e2a1f] p-[10px] rounded-[5px]">
                <iframe 
                    src={video}
                    width="476"
                    height="476"
                    style={{ border: 'none', overflow: 'hidden' }}
                    scrolling="no" frameborder="0"
                    allowfullscreen="true"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen="true" className="rounded-[5px] max-lg:w-[340px] max-lg:h-[340px] "/>
            </div>

            <div className="mt-[20px]">
                <p className="text-[#6cb569] text-[30px] font-medium max-lg:text-[26px] max-md:text-[22px] max-sm:text-[16px]">Classes will be held online </p>
            </div>

            <div className="flex gap-[10px] justify-center items-center w-[100%] max-lg:flex-col">
                {price1 !== null && (
                    <div className="bg-[#111a12] border border-[2px] border-[#1e2a1f] p-[20px] rounded-[5px] flex flex-col gap-[10px] justify-center items-start hover:bg-[#131f14] w-[30%] max-lg:w-[90%]">
                        <div className="flex justify-center items-center gap-[5px] font-medium">
                            <p className="text-[#8aab8a] max-xl:text-[14px]">{timesAWeek1} time</p>
                            <p className="max-xl:text-[12px]">a week</p>
                        </div>
                        <div className="flex justify-center items-center gap-[5px]">
                            <p className="text-[28px] font-bold max-xl:text-[18px] ">{price1}</p>
                            <p className="text-[#3a5e39] text-[14px] font-light max-xl:text-[12px] ">/ month</p>
                        </div>
                        <div className="flex justify-center items-center gap-[10px]">
                            <p className="line-through text-[#3a5e39] text-[14px] font-light">{discount1}</p>
                            <div className="p-[4px] bg-[#1a291b] border border-[#3a5e39] rounded-[30px]">
                                <p className="text-[#6cb569] text-[12px] font-medium pl-[5px] pr-[5px]">save {Math.floor(((Number(discount1.slice(1)) - Number(price1.slice(1))) / Number(discount1.slice(1))) * 100)}%</p>
                            </div>
                        </div>
                        <div className="flex justify-start items-center gap-[5px] text-[14px] h-[50px]">
                            <p className="text-[#8aab8a] font-medium">{timesAWeek1 * 4} sessions</p>
                            <p className="text-[#3a5e39]">per month</p>
                        </div>
                    </div>
                )}

                {price2 !== null && (
                    <div className="bg-[#111a12] border border-[2px] border-[#1e2a1f] p-[20px] rounded-[5px] flex flex-col gap-[10px] justify-center items-start hover:bg-[#131f14] w-[30%] max-lg:w-[90%]">
                        <div className="flex justify-center items-center gap-[5px] font-medium">
                            <p className="text-[#8aab8a] max-xl:text-[14px]">{timesAWeek2} times</p>
                            <p className="max-xl:text-[12px]">a week</p>
                        </div>
                        <div className="flex justify-center items-center gap-[5px]">
                            <p className="text-[28px] font-bold max-xl:text-[18px]">{price2}</p>
                            <p className="text-[#3a5e39] text-[14px] font-light max-xl:text-[12px]">/ month</p>
                        </div>
                        <div className="flex justify-center items-center gap-[10px]">
                            <p className="line-through text-[#3a5e39] text-[14px] font-light">{discount2}</p>
                            <div className="p-[4px] bg-[#1a291b] border border-[#3a5e39] rounded-[30px]">
                                <p className="text-[#6cb569] text-[12px] font-medium pl-[5px] pr-[5px]">save {Math.floor(((Number(discount2.slice(1)) - Number(price2.slice(1))) / Number(discount2.slice(1))) * 100)}%</p>
                            </div>
                        </div>
                        <div className="flex justify-start items-center gap-[5px] text-[14px] h-[50px]">
                            <p className="text-[#8aab8a] font-medium">{timesAWeek2 * 4} sessions</p>
                            <p className="text-[#3a5e39]">per month</p>
                        </div>
                    </div>
                )}

                {price3 !== null && (
                    <div className="bg-[#111a12] border border-[2px] border-[#1e2a1f] p-[20px] rounded-[5px] flex flex-col gap-[10px] justify-center items-start hover:bg-[#131f14] w-[30%] max-lg:w-[90%]">
                        <div className="flex justify-center items-center gap-[5px] font-medium">
                            <p className="text-[#8aab8a] max-xl:text-[14px]">{timesAWeek3} times</p>
                            <p className="max-xl:text-[12px]">a week</p>
                        </div>
                        <div className="flex justify-center items-center gap-[5px]">
                            <p className="text-[28px] font-bold max-xl:text-[18px]">{price3}</p>
                            <p className="text-[#3a5e39] text-[14px] font-light max-xl:text-[12px]">/ month</p>
                        </div>
                        <div className="flex justify-center items-center gap-[10px]">
                            <p className="line-through text-[#3a5e39] text-[14px] font-light">{discount3}</p>
                            <div className="p-[4px] bg-[#1a291b] border border-[#3a5e39] rounded-[30px]">
                                <p className="text-[#6cb569] text-[12px] font-medium pl-[5px] pr-[5px]">save {Math.floor(((Number(discount3.slice(1)) - Number(price3.slice(1))) / Number(discount3.slice(1))) * 100)}%</p>
                            </div>
                        </div>
                        <div className="flex justify-start items-center gap-[5px] text-[14px] h-[50px]">
                            <p className="text-[#8aab8a] font-medium">{timesAWeek3 * 4} sessions</p>
                            <p className="text-[#3a5e39]">per month</p>
                        </div>
                    </div>
                )}
            </div>
            <p className="text-[#6cb569] text-[30px] font-medium max-lg:text-[26px] max-md:text-[22px] max-sm:text-[16px]">Each class lasts for 2 hours</p>
        </div>
    </div>
  )
}

export default DisplayedCourse