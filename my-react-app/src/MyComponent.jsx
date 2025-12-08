import React, { useState } from "react";

const MyComponent = () => {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  function handleAddCar() {
    const newCar = { year: carYear, make: carMake, model: carModel };
    // setCars(cars.push(newCar));

    setCars((c) => [...c, newCar]);
    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");
  }
  function handleRemoveCar(index) {
    setCars((c) => c.filter((_, i) => i !== index));
  }
  function handleCarYear(event) {
    setCarYear(event.target.value);
  }
  function handleCarMake(event) {
    setCarMake(event.target.value);
  }
  function handleCarModel(event) {
    setCarModel(event.target.value);
  }
  return (
    <div>
      <h2>List of Car Objects:</h2>
      <ol>
        {cars.map((car, index) => (
          <li key={index} onClick={() => handleRemoveCar(index)}>
            {car.year} {car.make} {car.model}
          </li>
        ))}
      </ol>
      <input type="number" value={carYear} onChange={handleCarYear} />
      <br />
      <input
        type="text"
        value={carMake}
        onChange={handleCarMake}
        placeholder="Enter Car Make"
      />
      <br />
      <input
        type="text"
        value={carModel}
        onChange={handleCarModel}
        placeholder="Enter Car Model"
      />
      <br />
      <button onClick={handleAddCar}>Add Car</button>
    </div>
  );
};

export default MyComponent;
