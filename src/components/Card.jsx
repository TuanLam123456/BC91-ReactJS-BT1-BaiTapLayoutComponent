import React from "react";

const Card = () => {
  return (
    <div className="card h-100 text-center">
      <img src="placeholder.png" className="card-img-top" alt="Card" />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">Card title</h5>

        <p className="card-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapiente esse
          necessitatibus neque.
        </p>
        
          <a href="#" className="btn btn-primary btn-sm mt-auto">
            Find Out More!
          </a>
        
      </div>
    </div>
  );
};

export default Card;
