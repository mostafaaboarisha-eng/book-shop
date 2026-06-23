import background from "../assets/images/5176119115_f157862569_o 1.png"
import search from "../assets/images/Vector (1).png"
import mic from "../assets/images/Vector (2).png"

export default function HeroSectoin() {
  return (
    <>
    <div className="hero flex justify-center items-center relative w-full h-201 " style={{backgroundImage:`url(${background})`}}>
        <input className="w-107.5 h-14.75 rounded-l-[50px] bg-[#FFFFFF] pl-6" type="text"placeholder="Search" />
        <button className="w-9 h-14.75 bg-[#FFFFFF]"><img src={mic} alt="mic" /></button>
        <button className="w-17.5 h-14.75 rounded-r-[50px] pl-6 bg-[#D9176C]"><img src={search} /></button>
    

    </div>
    
    
    </>
  )
}
