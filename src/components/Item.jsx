import React from "react";
import Card from "./Card";

const Item = () => {
  return (
    <div className="container-fluid my-4">
      <div className="row g-3">
        <div className="col-lg-3 col-md-6">
          <Card />
        </div>
        <div className="col-lg-3 col-md-6">
          <Card />
        </div>
        <div className="col-lg-3 col-md-6">
          <Card />
        </div>
        <div className="col-lg-3 col-md-6">
          <Card />
        </div>
      </div>
    </div>
  );
};

export default Item;
