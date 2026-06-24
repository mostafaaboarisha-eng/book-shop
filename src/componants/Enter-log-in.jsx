import facebook from "../assets/images/Group.png"
import google from "../assets/images/logos_google-icon.png"
import eye from "../assets/images/Vector (9).png"
import { Link } from "react-router-dom"

export default function Enterlogin() {
  return (
    <>
    <div className="h-250 form flex flex-col items-center bg-[#F5F5F5] py-60">
        <h4 className="text-4 self-center text-[#D9176C] mb-10">Welcome Back!</h4>
        <form action="../pages/HomePage.jsx" >
        <div className="inputs flex flex-col">
            <label htmlFor="Email" className="mb-2 text-[18px] font-semibold text-[#222222]" >Your Email</label>
            <input type="email" id="Email" placeholder="example@gmail.com" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] "/>
            <label htmlFor="password" className="mb-2 text-[18px] font-semibold text-[#222222]" >Password</label>
            <input type="password"  id="password" placeholder="Enter password" className="w-xl h-12 border border-[#22222233] p-4 mb-4 rounded-2xl bg-[#FFFFFF] " />
        </div>
        <div className="forget flex justify-between">
            <div className="remmber flex gap-2">
                <input type="checkbox" id="Rememberme" />
                <label htmlFor="Rememberme" className="text-4 text-[#222222]">Remember me</label>
            </div>
            <Link to="ForgetPassword" className="text-4 text-[#D9176C]">Forget Password ?</Link>
        </div>
        <button type="submit" className="w-xl h-12 my-10 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C]">Log in</button>
        <div className="newAccount flex justify-center">
            <p className="text-4 text-[#222222]">Don’t have an account?</p>
            <Link to="SignUP" className="text-4 text-[#D9176C]">Signup</Link>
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
    </>
  )
}
