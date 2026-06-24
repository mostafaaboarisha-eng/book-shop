import Navbar from "../componants/Navbar"
import SectionPhoto from "../componants/SectionPhoto"
import Footer from "../componants/Footer"

export default function ResetPassword() {
  return (
    <>
    <Navbar/>
    <SectionPhoto/>
    <div className="Reset flex flex-col items-center py-30 bg-[#F5F5F5]">
        <h4 className="text-4 text-center text-[#D9176C] mb-5">Create new password!</h4>
        <p className="text-4 text-[#222222] text-center mb-1">Create a strong password</p>
        <p className="text-4 text-[#222222] text-center mb-10">Your new password must be different from previous one</p>
        <form action="../pages/HomePage.jsx" className="">
            <div className="inputs flex flex-col">
                <label htmlFor="password1" className="mb-2 text-[18px] font-semibold text-[#222222]" >Password</label>
                <input type="password" minLength="8" id="password1" placeholder="Enter password" className="w-xl h-12 border border-[#22222233] p-4  rounded-2xl bg-[#FFFFFF] " />
                <p className="text-[14px] text-[#22222280] mt-2 mb-6">Must be at least 8 characterss</p>
                <label htmlFor="password" className="mb-2 text-[18px] font-semibold text-[#222222]" >Confirm password</label>
                <input type="password" minLength="8" id="password" placeholder="Confirm password" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] " />
            </div>
            <div className="remmber flex gap-2">
                <input type="checkbox" id="Rememberme" />
                <label htmlFor="Rememberme" className="text-4 text-[#222222]">Remember me</label>
            </div>
            <button type="submit" className="w-xl h-12 my-10 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C]">Reset password</button>
        </form>
    </div>
    <Footer/>
    </>
  )
}
