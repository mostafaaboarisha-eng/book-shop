import book from '../assets/images/81ZLwAwD-ML 2.png'
import book2 from '../assets/images/71gnJ-dXgxL._AC_UF1000,1000_QL80_ 2.png'
import book3 from '../assets/images/images 2.png'
import book4 from '../assets/images/9780226826677 2.png'
import book5 from '../assets/images/9780226822952 2.png'
import book6 from '../assets/images/61QcIJLU4lL._AC_SX679_ 2.png'
import book7 from '../assets/images/content 2.png'
import book8 from '../assets/images/s-l1600 2.png'


export default function BestSeller() {
  return (
    <>
    <div className="best flex flex-col items-center py-30 bg-[#3B2F4A]">
        <h1 className='text-[26px] font-bold text-[#FFFFFF] mb-2 ' >Best Seller</h1>
        <p className='text-4 text-amber-50 mb-20' >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
        <div className="bestBooks overflow-hidden flex gap-8 mb-32">
            <img src={book} className='w-43.25' alt="book" />
            <img src={book2} className='w-43.25' alt="book" />
            <img src={book3} className='w-43.25' alt="book" />
            <img src={book4} className='w-43.25' alt="book" />
            <img src={book5} className='w-43.25' alt="book" />
            <img src={book6} className='w-43.25' alt="book" />
            <img src={book7} className='w-43.25' alt="book" />
            <img src={book8} className='w-43.25' alt="book" />

        </div>
        <button className="w-45 h-12 rounded-xl text-[16px] text-[#FFFFFF] bg-[#D9176C]">Shop now</button>

    </div>
    
    </>
  )
}
