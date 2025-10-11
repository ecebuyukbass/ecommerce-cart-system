import React, { Component } from 'react';

class Container extends Component {
  render() {
    return (
      <div className="app-container">
        {this.props.children}
      </div>
    );
  }
}

export default Container;
