export default function CardComponent({cardImage,cardTitle,cardText}) {
  return (
    <>
    <div className="card w-68.75 h-fit">
        <img src={cardImage} alt="icon" className="size-7.5 mb-4" />
        <h1 className="text-4.5 font-bold text-[#222222] mb-2">{cardTitle}</h1>
        <p className="text-4.5  text-[#222222]  ">{cardText}</p>
    </div>
    
    
    </>
  )
}
