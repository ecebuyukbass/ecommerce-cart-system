import React, { Component } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";

class ProductDetail extends Component {
  constructor(props){
    super(props);
    this.state={
      count: 1,
    }
  }

increment = () => {
    this.setState(prev => ({ count: prev.count + 1 }));
  }
decrement = () => {
    this.setState(prev => ({ count: Math.max(0, prev.count - 1) }));
  }

   handleAddToCart = () => {
    const { onAddToCart } = this.props;
    const { product } = this.props.location.state || {};
    const { count } = this.state;

    if (onAddToCart && product) {
      onAddToCart({ ...product, quantity: count });
      alert(`${count} adet ürün sepete eklendi!`);
    }
  };

  
  
  render() {
    
    let { product } = this.props.location.state || {};

    if (!product && this.props.location.selectedProduct) {
      product = this.props.location.selectedProduct;
    }

    if (!product) {
      return <p>Ürün bilgisi bulunamadı.</p>;
    }
    

    return (
      <div>
        <h1>{product.title}</h1>
        <div>
          <img
          src={product.image}
          alt={product.title}
        />
        <p className="detailtable">{product.description}</p>
        <p>
          <strong className="detailPrice"> Price: ${product.price} </strong> 
        </p>
        </div>

    <div className="ikonlar">
      <CiSquarePlus style={{marginRight:"15px", cursor: 'pointer'}} onClick={this.increment} />
      <span style={{margin: '0 8px'}}>{this.state.count}</span>
      <CiCircleMinus style={{marginLeft:"15px", cursor: 'pointer'}} onClick={this.decrement} />
    </div>

        <div>
               <button className='buttonProduct' onClick={this.handleAddToCart}> Sepete ekle </button>
              <button className="back" onClick={() => this.props.history.push("/")}>Geri Dön</button>


        </div>


        
      </div>
    );
  }
}

export default ProductDetail;
