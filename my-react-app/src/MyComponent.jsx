import { useState } from "react";
import React from "react";

const MyComponent = () => {
  let [name, setName] = useState("Guest");
  let [age, setAge] = useState(20);
  let [quality, setQuality] = useState("");
  let [payment, setPayment] = useState("");
  let [jobType, setJobType] = useState("");

  const handleNameChange = (event) => {
    setName(event.target.value);
  };
  const handleAgeChange = (event) => {
    setAge(event.target.value);
  };
  const handleQualityChange = (event) => {
    setQuality(event.target.value);
  };
  const handlePaymentChange = (event) => {
    setPayment(event.target.value);
  };
  const handleJobTypeChange = (event) => {
    setJobType(event.target.value);
  };
  return (
    <div>
      <input value={name} onChange={handleNameChange} />
      <p>Name: {name}</p>
      <input value={age} onChange={handleAgeChange} type="number" />
      <p>Age: {age}</p>
      <input
        value={quality}
        onChange={handleQualityChange}
        type="textArea"
        placeholder="Mention Qualities like HardWoorking,Diligent etc"
      />
      <p>Qualities: {quality}</p>
      <select value={payment} onChange={handlePaymentChange}>
        <option value="">Select an Option</option>
        <option value="VISA">VISA</option>
        <option value="MASTERCARD">MASTERCARD</option>
        <option value="RUPAY">RUPAY</option>
      </select>
      <p>Payment Method: {payment}</p>
      <label>
        <input
          type="radio"
          value={"Full-Time"}
          checked={jobType === "Full-Time"}
          onChange={handleJobTypeChange}
        />
        Full-Time
      </label>
      <label>
        <input
          type="radio"
          value={"Part-Time"}
          checked={jobType === "Part-Time"}
          onChange={handleJobTypeChange}
        />
        Part-Time
      </label>
      <p>Job-Type: {jobType}</p>
    </div>
  );
};

export default MyComponent;
