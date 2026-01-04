import "./style.css";

const Cards = ({item}) => {

    const showId = (id) => {
        console.log("ID товара:", id)
    }

  
    return(
    <div className="card_product_main">
        <div className="block_img">
            <img src={item.product_img} alt="" />
        </div>
        <div className="title_product">
            <p className="name_product">{item.product_name}</p>
            <p>{item.product_price}c.</p>
            <button onClick={() => showId(item.id)}>
                В корзину
            </button>
        </div>
    </div>)

}

export default Cards