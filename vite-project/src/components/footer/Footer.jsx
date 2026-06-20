import FooterCard from "./FooterCard"
const Footer = () => {
  return (
    <div className='w-[100%] h-[300px] bg-[#0d1410] flex flex-col justify-center items-center gap-[20px] border-solid border-[#1e2a1f] border-t-[1px] max-sm:h-[auto]'>
      <p className="font-medium text-[#8aab8a] text-[42px] max-lg:text-[32px]">What we guarantee</p>
      <div className="flex justify-center items-center gap-[20px] max-sm:flex-col">
        <FooterCard title='Expert faculty' description='Learn from instructors who have worked in the field, not just studied it. Every lesson is shaped by real experience and practical knowledge.'/>
        <FooterCard title='Certification' description='Earn credentials that are recognised by leading employers and actually reflect what you are capable of — not just that you sat through a course.'/>
        <FooterCard title='Community' description='Connect with peers, alumni, and mentors who are on the same path. The relationships you build here often matter as much as the skills.'/>
      </div>
    </div>
  )
}

export default Footer