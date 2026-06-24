import Navbar from "../componants/Navbar"
import SectionPhoto from "../componants/SectionPhoto"
import Footer from "../componants/Footer"



export default function ForgetPassword() {
  return (
    <>
        <Navbar/>
        <SectionPhoto/>
        <div className=" h-250 forgetPass flex flex-col items-center py-30 bg-[#F5F5F5]">
            <h4 className="text-[16px] self-center text-[#D9176C] mb-4">Forget Password?</h4>
            <p className="text-[16px] text-[#222222] text-center mb-10">Enter your email to reset your password</p>
            <form action="../pages/AddCode.jsx" className="flex flex-col mb-10">
                <label htmlFor="Email" className="mb-2 text-[18px] font-semibold text-[#222222] text-start" >Your Email</label>
                <input type="email" id="Email" placeholder="example@gmail.com" className="w-xl h-12 border border-[#22222233] self-center p-4 mb-4 rounded-2xl bg-[#FFFFFF] "/>
                <button type="submit" className="w-xl h-12 my-10 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C] self-center">Send reset code</button>
            </form>
            
            
        </div>
        <Footer/>
        
        
    
    
    
    </>
  )
}
