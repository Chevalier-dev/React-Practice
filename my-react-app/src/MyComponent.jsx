import React, { useState } from "react";

const MyComponent = () => {
  const [foods, setFoods] = useState(["Pizza", "Burger", "Sushi"]);
  function handleAddFood() {
    const newFood = document.getElementById("foodInput").value;
    document.getElementById("foodInput").value = "";
    setFoods((f) => [...f, newFood]);
  }
  function handleRemoveFood(index) {
    setFoods(foods.filter((_, i) => i !== index));
  }

  return (
    <div>
      <p>List of Food:</p>
      <ol>
        {foods.map((food, index) => (
          <li
            key={index}
            onClick={() => {
              handleRemoveFood(index);
            }}
          >
            {food}
          </li>
        ))}
      </ol>
      <input type="text" id="foodInput" placeholder="Enter Food Name" />
      <button onClick={handleAddFood}>Add Food</button>
    </div>
  );
};

export default MyComponent;
