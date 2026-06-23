import book from '../assets/images/81ZLwAwD-ML 4.png'
import book2 from '../assets/images/81ZLwAwD-ML 4 (1).png'
import cardinfo from '../assets/images/Frame 1000004769.png'
import cardinfo2 from '../assets/images/Frame 1000004769 (1).png'

export default function Recomended () {
  return (
    <>
    <div className="recomend py-30 px-15 bg-[#F5F5F5]">
        <h1 className='text-[26px] font-bold text-[#222222] mb-10'>Recomended For You</h1>
        <div className="CardRwcomend flex gap-6 ">
            <div className="card flex gap-10 bg-[FFFFFF] w-162 h-fit">
                <img src={book} alt="book" className='w-44' />
                <img src={cardinfo}className='w-88.25' />
            </div>
            <div className="card flex gap-10 bg-[FFFFFF] w-162 h-fit">
                <img src={book2} alt="book" className='w-44' />
                <img src={cardinfo2}className='w-88.25' />
            </div>
        </div>

    </div>


    </>
  )
}
