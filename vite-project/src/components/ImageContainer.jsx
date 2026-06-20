const ImageContainer = ({ img, openImage }) => {
  return (
    <div className="bg-[#111a12] p-[20px] border-solid border-[#3a5e39] border-[1px] rounded-[5px]">
        <img src={img} className="w-[400px] h-[270px] rounded-[5px] hover:cursor-pointer hover:bg-[#1e2a1f] max-lg:w-[300px] max-lg:h-[200px] max-md:w-[220px] max-md:h-[145px] max-sm:w-[300px] max-sm:h-[200px]" onClick={() => openImage(img)} />
    </div>
  )
}

export default ImageContainer