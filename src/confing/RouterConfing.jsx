import React, { Component } from 'react';
import { Switch, Route } from "react-router-dom";
import HomePage from '../pages/HomePage';
import ProductDetail from '../components/ProductDetail';
import Cart from '../components/Cart';

class RouterConfing extends Component {
  render() {
    const { onAddToCart, cart, onRemoveFromCart } = this.props;

    return (
      <Switch>
        <Route exact path="/" component={HomePage} />

        <Route
          path="/product-details/:id"
          render={(props) => (
            <ProductDetail {...props} onAddToCart={onAddToCart} />
          )}
        />

        <Route
          path="/cart"
          render={(props) => (
            <Cart {...props} cart={cart} onRemoveFromCart={onRemoveFromCart} />
          )}
        />
      </Switch>
    );
  }
}

export default RouterConfing;
