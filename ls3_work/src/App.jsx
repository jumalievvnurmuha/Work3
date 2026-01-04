import './App.css'
import Cards from "./components/card/Cards"
import playstation from "../src/assets/playstation.jpeg"
import laptop from "../src/assets/laptop.jpeg"
import headphones from "../src/assets/headphones.jpeg"
import iphone from "../src/assets/iphone.jpeg"
import macbook from "../src/assets/macbook.jpeg"
import TV from "../src/assets/playstation.jpeg"
import Ipad from "../src/assets/Ipad.jpeg"
import Xbox from "../src/assets/Xbox.jpeg"
import mouse from "../src/assets/mouse.jpeg"

function App() {

  const product_cards = [
    {
        product_img:playstation,
        product_name:"Playstation",
        product_price:50000,
        id:1
    },
    {
        product_img:laptop,
        product_name:"Laptop",
        product_price:96000,
        id:2
    },
    {
        product_img:headphones,
        product_name:"Headphones",
        product_price:14000,
        id:3
    },
    {
        product_img:iphone,
        product_name:"Iphone",
        product_price:120000,
        id:4
    },
    {
        product_img:macbook,
        product_name:"Macbook",
        product_price:235000,
        id:5
    },
    {
        product_img:TV,
        product_name:"TV",
        product_price:150000,
        id:6
    },
    {
        product_img:Xbox,
        product_name:"Xbox",
        product_price:45000,
        id:7
    },
    {
        product_img:Ipad,
        product_name:"Ipad",
        product_price:75000,
        id:8
    },
    {
        product_img:mouse,
        product_name:"Mouse",
        product_price:3000,
        id:8
    },
  ]
  return (
    <div>
      <div className='list_product'>
        {
          product_cards.map((item) => (
            <Cards item={item}/>
          ))
        }
      </div>
    </div>
  )
}

export default App
