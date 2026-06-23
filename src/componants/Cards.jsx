import CardComponent from "./CardComponent"
import car from "../assets/images/Vector (3).png"
import credit from "../assets/images/credit-card-buyer 1.png"
import returnProduct from "../assets/images/Vector (4).png"
import customer from "../assets/images/Vector (5).png"

export default function Cards() {
    let card1 = "Fast & Reliable Shipping"
    let card2 = "Secure Payment"
    let card3 = "Easy Returns"
    let card4 = "24/7 Customer Support"
    let cardText1="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo."
    let cardText2="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo."
    let cardText3="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo."
    let cardText4="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo."
  return (
    <>
    <div className="cards grid grid-cols-4 gap-15 px-15 my-30">
        <CardComponent cardImage={car} cardTitle={card1} cardText={cardText1} />
        <CardComponent cardImage={credit} cardTitle={card2} cardText={cardText2} />
        <CardComponent cardImage={returnProduct} cardTitle={card3} cardText={cardText3} />
        <CardComponent cardImage={customer} cardTitle={card4} cardText={cardText4} />
        
    </div>
    </>
  )
}
