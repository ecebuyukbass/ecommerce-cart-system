import React, { Component } from 'react'
import {withRouter} from "react-router-dom"

class ProductItem extends Component {

render() {
    const { product, onSelect, onAddToCart } = this.props;
  console.log("ProductItem render:", product.title); 

  
 console.log(product)
    return (
      <div className='product-card'>
        <img src={product.image}  />
        <h3>{product.title}</h3>

        <hr></hr>
        <button className='button-detail'onClick={() => onSelect(product)}>Ürün Detayını Gör</button>

       <p>{product.price} $</p>
       
      </div>
      
    )
  }
}



export default withRouter(ProductItem);

