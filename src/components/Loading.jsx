import React, { Component } from "react";

class Loading extends Component {
  render() {
      const { loading ,text} = this.props;
    if (!loading) return null;


    return (
      <div className="loading-overlay">
        <div className="spinner"></div>
        <p>{text || "Yükleniyor..."}</p>
      </div>
    );
  }
}

export default Loading;
