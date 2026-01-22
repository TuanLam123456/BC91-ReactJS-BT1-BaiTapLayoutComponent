import React from "react";
import Banner from "./Banner";
import Item from "./Item";

const Body = () => {
  return (
    <div className="pt-3">
      <div className="row bg-secondary w-50 mx-auto">
        <Banner />
      </div>
      <div className="row w-50 mx-auto">
        <Item />
      </div>
    </div>
  );
};

export default Body;
