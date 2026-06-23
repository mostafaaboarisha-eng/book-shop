import { Link } from "react-router-dom"
import icon from "../assets/images/Vector.png"

export default function Navbar() {
  return (
    <>
    <div className="nav absolute flex items-center px-36 w-full h-24 bg-gray-500/20 z-20">
        <div className="logo flex gap-1.25 mr-6">
            <img src={icon} className="size-8" />
            <p className="text-[#FFFFFF] text-[18px]">Bookshop</p>
        </div>
        <div className="line w-2px h-7.5 mx-6 border border-amber-50 bg-gray-500"></div>
        <div className="links flex gap-10">
            <Link to="/" className=" text-[#EAA451] text-[18px] has-open:text-[#EAA451]">Home</Link>
            <Link to="Books" className="text-[#FFFFFF] hover:text-[#EAA451] text-[18px] has-open:text-[#EAA451]">Books</Link>
            <Link to="About" className="text-[#FFFFFF] hover:text-[#EAA451] text-[18px] has-open:text-[#EAA451] whitespace-nowrap">About us</Link>
        </div>
        <div className="buttons flex gap-3  ml-137.75">
            <button type="button" className="w-20 h-11 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C]">Log in</button>
            <button type="button" className="w-20 h-11 rounded-xl text-[16px] text-[#D9176C] bg-[#FFFFFF]">Sign Up</button>
        </div>
    </div>
    </>
  )
}
