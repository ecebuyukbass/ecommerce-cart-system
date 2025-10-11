import logo from './logo.svg';
import React, { Component } from 'react';
import Container from './components/Container';
import Header from './components/Header';
import './_uygulama.scss';
import RouterConfing from './confing/RouterConfing';
import Loading from './components/Loading';
import Cart from './components/Cart';

class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      cart: [],
    };
  }
   componentDidMount() {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      this.setState({ cart: JSON.parse(savedCart) });
    }
  }
  componentDidUpdate(_, prevState) {
    if (prevState.cart !== this.state.cart) {
      localStorage.setItem("cart", JSON.stringify(this.state.cart));
    }
  }

  handleAddToCart = (product) => {
  this.setState((prevState) => {
    const existing = prevState.cart.find((p) => p.id === product.id);

    if (existing) {
      return {
        cart: prevState.cart.map((p) =>
          p.id === product.id
            ? { ...p, quantity: (p.quantity || 1) + product.quantity }
            : p
        ),
      };
    } else {
      return { cart: [...prevState.cart, product] };
    }
  });
};

   

  handleRemoveFromCart = (productId) => {
    this.setState((prevState) => ({
      cart: prevState.cart.filter((p) => p.id !== productId),
    }));
  };

  render() {
    const { cart } = this.state;

    
    return (
      
        <Container>
        <Header cartCount={cart.reduce((total, item) => total + (item.quantity || 1), 0)} />
          <Loading/>

         <RouterConfing
          onAddToCart={this.handleAddToCart}
          cart={cart}
          onRemoveFromCart={this.handleRemoveFromCart}
        />     
           </Container>
      

    );
}

}

export default App;
