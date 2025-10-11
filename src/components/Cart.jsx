import React, { Component } from "react";

class Cart extends Component {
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

  calculateTotal = () => {
    const { cart } = this.state;
    return cart
      .reduce((total, item) => total + item.price * (item.quantity || 1), 0)
      .toFixed(2);
  };

  handleIncrease = (id) => {
    this.setState((prev) => ({
      cart: prev.cart.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      ),
    }));
  };

  handleDecrease = (id) => {
    this.setState((prev) => ({
      cart: prev.cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 1) }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  };

  handleRemove = (id) => {
    this.setState((prev) => ({
      cart: prev.cart.filter((item) => item.id !== id),
    }));
  };

  handleClearCart = () => {
    this.setState({ cart: [] });
    localStorage.removeItem("cart");
  };

  render() {
    const { cart } = this.state;
    const { history } = this.props;

    if (!cart || cart.length === 0) {
      return (
        <div className="cart-empty">
          <h2> Sepetiniz Boş</h2>
          <button className="back" onClick={() => history.push("/")}>
            Alışverişe Devam Et
          </button>
        </div>
      );
    }

    return (
      <div className="cart-container">
        <h1>Sepetim</h1>

        <table className="cart-table">
          <thead>
            <tr>
              <th>Ürün</th>
              <th>Fiyat</th>
              <th>Adet</th>
              <th>Toplam</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td className="cart-title">{item.title}</td>
                <td>${item.price}</td>
                <td>
                  <button onClick={() => this.handleDecrease(item.id)}>-</button>
                  <span style={{ margin: "0 8px" }}>{item.quantity}</span>
                  <button onClick={() => this.handleIncrease(item.id)}>+</button>
                </td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => this.handleRemove(item.id)}
                  >
                    SİL
                  </button> 
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="cart-footer">
          <h2>Toplam: ${this.calculateTotal()}</h2>
          <button className="clear-btn" onClick={this.handleClearCart}>
            Sepeti Boşalt 
          </button>
          <button className="back" onClick={() => history.push("/")}>
            Alışverişe Devam Et
          </button>
        </div>
      </div>
    );
  }
}

export default Cart;
