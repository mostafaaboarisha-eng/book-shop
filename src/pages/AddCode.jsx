import Navbar from "../componants/Navbar"
import SectionPhoto from "../componants/SectionPhoto"
import Footer from "../componants/Footer"
import { Link } from "react-router-dom"
export default function AddCode() {
  return (
    <>
    <Navbar/>
    <SectionPhoto/>
    <div className="AddCode h-250 flex flex-col items-center py-30 bg-[#F5F5F5]">
        <h4 className="text-4 self-center text-[#D9176C] mb-4">Reset your password!</h4>
        <p className="text-4 text-[#222222] text-center mb-10">Enter the 4 dights code that you received on your email</p>
        <form action="../pages/ResetPassword.jsx">
        <div className="Inputs flex justify-center gap-4">
            <input type="text" inputMode="numeric" pattern="[0-9*]"  maxLength="1" placeholder="*" className="size-15 text-center font-bold border border-[#222222] rounded-xl"/>
            <input type="text" inputMode="numeric" pattern="[0-9*]"  maxLength="1" placeholder="*" className="size-15 text-center font-bold border border-[#222222] rounded-xl"/>
            <input type="text" inputMode="numeric" pattern="[0-9*]"  maxLength="1" placeholder="*" className="size-15 text-center font-bold border border-[#222222] rounded-xl"/>
            <input type="text" inputMode="numeric" pattern="[0-9*]"  maxLength="1" placeholder="*" className="size-15 text-center font-bold border border-[#222222] rounded-xl"/>
        </div>
        <button type="submit" className="w-xl h-12 my-10 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C] self-center">Reset password</button>
        </form>
        <div className="flex ">
            <p className="text-[16px] text-[#222222] ">Didn’t receive a code?</p>
            <Link to="AddCode" className="text-4 text-[#D9176C]">Send again</Link>
        </div>
        
    </div>
    <Footer/>
    
    
    
    </>
  )
}
