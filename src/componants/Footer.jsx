import facebook from '../assets/images/Vector (6).png'
import insta from '../assets/images/Vector (7).png'
import youtube from '../assets/images/Social Icons.png'
import X from '../assets/images/Vector (8).png'
import lang from '../assets/images/earth-americas (1) 1.png'
import icon from '../assets/images/Vector.png'
import vector from '../assets/images/arrow-left.png'

import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>
    <div className="footer bg-[#3B2F4A] py-30 px-15">
        <div className="top flex justify-between">
            <div className="leftPart flex items-center">
                <div className="logo flex gap-1.25 mr-6">
                    <img src={icon} className="size-8" />
                    <p className="text-[#FFFFFF] text-[18px]">Bookshop</p>
                </div>
                <div className="links flex gap-10">
                    <Link to="/" className=" text-[#EAA451] text-[18px] has-open:text-[#EAA451]">Home</Link>
                    <Link to="Books" className="text-[#FFFFFF] hover:text-[#EAA451] text-[18px] has-open:text-[#EAA451]">Books</Link>
                    <Link to="About" className="text-[#FFFFFF] hover:text-[#EAA451] text-[18px] has-open:text-[#EAA451] whitespace-nowrap">About us</Link>
                </div>
            </div>
            <div className="icons flex gap-6 ">
                <a href="http://">
                <img src={facebook} className='size-6'/>
                </a>
                <a href="http://">
                <img src={insta} className='size-6'/>
                </a>
                <a href="http://">
                <img src={youtube} className='size-6'/>
                </a>
                <a href="http://">
                <img src={X} className='size-6'/>
                </a>
            </div>
        </div>
        <hr className='my-4 mx-15 bg-[#FFFFFF33]' />
        <div className="bottom flex justify-between items-center">
            <p className='text-[14px] text-[#FFFFFF]'>Developed By EraaSoft All Copy Rights Reserved@2024</p>
            <div className="buttons flex gap-3">
                <img src={lang} className='size-6' />
                <button className='flex px-2 py-1 border border-[#FFFFFF80] rounded-xl'>
                    <span>English</span>
                    <img src={vector} className='size-6' />
                </button>
            </div>
        </div>

    </div>
    </>
  )
}
