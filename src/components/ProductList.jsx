import React, { Component } from 'react'
import axios from "axios";
import ProductItem from './ProductItem';
import Loading from './Loading';
import { withRouter } from "react-router-dom"; 


const BASE_URL="https://fakestoreapi.com/products";

 class ProductList extends Component {

    constructor(props){
        super(props);
        this.state = {
            products: [],
            selectedProduct:null,
            loading:true,
            error: null
        }
    }

componentDidMount() {
  
    this.getAllproducts();
  }


getAllproducts = () =>{
    axios.get(BASE_URL)
       .then(response => {
        console.log(response.data);
        this.setState({ products: response.data, loading:false});
    }) 
    .catch(error=> {
        this.setState({ error: " ürünler yüklenmedi" , loading:false});
        console.error(error);
    });
 }

 handleSelectProduct = (product) => {
    console.log("Seçilen ürün:", product);
    this.setState({ selectedProduct: product });
    this.props.history.push({
      pathname: `/product-details/${product.id}`,
      state: { product },
    });
    console.log("çalısıyorummm")
  };



  render() {
    const { products, loading } = this.state;
    const { onAddToCart } = this.props;


    if (loading || products.length === 0) {
      return <Loading loading={true} text={loading ? "Yükleniyor..." : "Ürün bulunamadı"} />;
    }
    return (
      <div className="product-list">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            onAddToCart={() => onAddToCart(product)} 
            onSelect={() => this.handleSelectProduct(product)}
          />
        ))}
      </div>
    );
  }
}

export default withRouter(ProductList);
