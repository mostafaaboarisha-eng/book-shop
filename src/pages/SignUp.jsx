import Navbar from "../componants/Navbar"
import SectionPhoto from "../componants/SectionPhoto"
import Footer from "../componants/Footer"
import { Link } from "react-router-dom"
import facebook from "../assets/images/Group.png"
import google from "../assets/images/logos_google-icon.png"

export default function SignUP() {
  return (
    <>
    <Navbar/>
    <SectionPhoto/>
    <div className="SignUP flex flex-col items-center py-30 bg-[#F5F5F5]">
      <form action="../pages/HomePage.jsx" className="flex flex-col">
      
        <label htmlFor="first" className="mb-2 text-[18px] font-semibold text-[#222222]">First Name</label>
        <br/>
        <input type="text" id="first" placeholder="ex:mostafa" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] "  />
        <br/>
        <label htmlFor="last" className="mb-2 text-[18px] font-semibold text-[#222222]">Last Name</label>
        <br/>
        <input type="text" id="last" placeholder="ex:mahmoud" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] "  />
        <label htmlFor="Email" className="mb-2 text-[18px] font-semibold text-[#222222]" >Your Email</label>
        <input type="email" id="Email" placeholder="example@gmail.com" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] "/>
        <label htmlFor="password1" className="mb-2 text-[18px] font-semibold text-[#222222]" >Password</label>
        <input type="password" minLength="8" id="password1" placeholder="Enter password" className="w-xl h-12 border border-[#22222233] p-4  rounded-2xl bg-[#FFFFFF] " />
        <p className="text-[14px] text-[#22222280] mt-2 mb-6">Must be at least 8 characterss</p>
        <label htmlFor="password" className="mb-2 text-[18px] font-semibold text-[#222222]" >Confirm password</label>
        <input type="password" minLength="8" id="password" placeholder="Confirm password" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] " />
        <div className="remmber flex gap-2">
            <input type="checkbox" id="Rememberme" />
            <label htmlFor="Rememberme" className="text-4 text-[#222222]">Remember me <span className="text-[#D9176C]">Terms & Conditions</span></label>
        </div>
        <button type="submit" className="w-xl h-12 my-10 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C]">Sign Up</button>
        <div className="newAccount flex justify-center">
            <p className="text-4 text-[#222222]">Already have an account?</p>
            <Link to="Log in" className="text-4 text-[#D9176C]">Log In</Link>
        </div>
        <p className="text-4 text-[#00000080] mt-10 mb-6 text-center ">OR</p>
        <div className="fastlogin flex flex-col gap-3">
            <button type="button" className="w-xl h-12 shadow-[#6161610D] flex justify-center items-center gap-2.5 rounded-xl bg-[#FFFFFF]">
                <img src={google} alt="google" className="size-5" />
                <span  className="text-[16px] text-[#222222]">Login with Google</span>
            </button>
            <button type="button" className="w-xl h-12 shadow-[#6161610D] flex justify-center items-center gap-2.5 rounded-xl bg-[#FFFFFF]">
                <img src={facebook} alt="google" className="size-5" />
                <span  className="text-[16px] text-[#222222]">Login with Facebook</span>
            </button>

        </div>
      
      
      </form>
      
    </div>
    <Footer/>
    
    
    </>
  )
}