import timer from '../assets/images/Group 1000003321.png'
import card from '../assets/images/Frame 1000004797.png'
import left from '../assets/images/right.png'
import right from '../assets/images/arrow-left.png'

export default function Sale() {
  return (
    <>
        <div className='sale px-15 py-30 bg-[#F5F5F5]'>
            <div className="head flex justify-between">
                <div className="textHead">
                    <h1 className='text-[26px] font-bold'>Flash Sale</h1>
                    <p className='text-4 text-[#22222280]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>
                 <img src={timer} alt="timer" className='w-36.25' />
            </div>
           
            <div className="cards flex gap-10 items-center justify-center">
                <button className='w-11 h-11 rounded-full bg-[#0000001A] flex justify-center items-center'><img src={left} className='w-6'/></button>
                <img src={card} className='w-106' />
                <img src={card} className='w-106' />
                <button className='w-11 h-11 rounded-full bg-[#0000001A] flex justify-center items-center'><img src={right} className='w-6'/></button>
            </div>
        </div>
    </>
  )
}
