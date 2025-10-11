import React, { Component } from 'react';
import pasta from '../images/pasta.jpg'; 
import { SlBasketLoaded } from "react-icons/sl";
import { MdNightlight } from "react-icons/md";
import { Link } from 'react-router-dom';

class Header extends Component {

  constructor(props) {
    super(props);
    this.state = {
      isDarkTheme: false
    };
  }

  handleThemeChange = () => {
    this.setState((prevState) => ({
      isDarkTheme: !prevState.isDarkTheme
    }));
  };

  render() {
    const { isDarkTheme } = this.state;
    const themeClass = isDarkTheme ? 'dark-theme' : 'light-theme';
    const { cartCount=0 } = this.props;

    return (
      <div className={`header-container ${themeClass}`}>
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <Link to="/">
              <img className="logo" src={pasta} alt="pasta" />
            </Link>
            <p className="logotitle"> GİT GETİR DÜKKANI </p>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            <input className="inputHomepage" type="text" placeholder="Aradığını bul" />
             <div className="icon-wrapper">
              <MdNightlight className="icon" onClick={this.handleThemeChange} />

              <div className="cart-wrapper">
                  <Link to="/cart">
                  <SlBasketLoaded className="cart-icon" />
                </Link>               
               {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }
}

export default Header;
