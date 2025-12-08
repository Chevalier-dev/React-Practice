import React, { useState } from "react";

const MyComponent = () => {
  const [car, setCar] = useState({
    year: 2019,
    make: "Ford",
    model: "Mustang",
  });

  const handleYearChange = (event) => {
    setCar((car) => ({ ...car, year: event.target.value }));
  };
  const handleMakeChange = (event) => {
    setCar((car) => ({ ...car, make: event.target.value }));
  };
  const handleModelChange = (event) => {
    setCar((car) => ({ ...car, model: event.target.value }));
  };

  return (
    <div>
      <p>
        Your Favorite Car is: {car.year} {car.make} {car.model}
      </p>
      <input type="number" value={car.year} onChange={handleYearChange} />
      <input type="text" value={car.make} onChange={handleMakeChange} />
      <input type="text" value={car.model} onChange={handleModelChange} />
    </div>
  );
};

export default MyComponent;
