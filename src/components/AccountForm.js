import React from 'react'
import { useAuth } from './authentication/AuthContext';
import api from '../api/axiosConfig';
import { useState, useEffect } from 'react';
import "../styles/AccountForm.css"

const AccountForm = () => {

    const {logout} = useAuth();
    const [userData, setUserData] = useState({
        username: '',
        height: '',
        weight: '',
        age: '',
        physicalActivity: '',
        gender: ''
    })
    const [bmi, setBmi] = useState(null);
    const [bmiCategory, setBmiCategory] = useState(null);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); 
    const [bmiMessage, setBmiMessage] = useState('');
    const [bmiMessageType, setBmiMessageType] = useState('');

    useEffect(() => {
        const fetchData = async () => {
          try{
            const response = await api.get("account/data");
            if(response.status === 200) {
                setUserData(response.data);
            }
            else {
                logout?.();
                console.log("User timed out. Source: AccountForm");
            }
          } catch (error) {
            console.log("useEffect AccountForm unexpected error.", error); 
          }
        }
        fetchData();
    }, []);

const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
        ...prev,
        [name]: value
    }));
};
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await api.put("account/update", userData);
    if(response.status === 200) {
        console.log("Update successful");
        setMessage("Updated successfully");
        setMessageType("success");
    }
  } catch (err) {
        setMessage("Update failed, mind the constraints: height 1-249; weight 1-249; age 15-99");
        setMessageType("error")
        console.log("Update failed", err);
    }
};
const calculateBmi = () => {
  const { height, weight } = userData;

  if (!height || !weight || height <= 0 || weight <= 0) {
    setBmiMessage("Please enter valid height and weight values.");
    setBmiMessageType("error");
    return;
  }

  const bmiValue = (weight / ((height / 100) ** 2)).toFixed(2);
  setBmi(bmiValue);

  let category = "";
  if (bmiValue < 18.5) category = "Underweight";
  else if (bmiValue < 25) category = "Normal weight";
  else if (bmiValue < 30) category = "Overweight";
  else category = "Obese";

  setBmiCategory(category);
  setBmiMessage(`Your BMI is ${bmiValue} (${category})`);
};

  return (
<div className="account-wrapper">
  <div className="account-left">
      <h1>Profile</h1>
  <form className="account-form" onSubmit={handleSubmit}>
      <label>
        Height (cm):
        <input type="number" name="height" value={userData.height} onChange={handleChange} />
      </label>
    <label>
      Weight (kg):
      <input type="number" name="weight" value={userData.weight} onChange={handleChange} />
    </label>

    <label>
      Age:
      <input type="number" name="age" value={userData.age} onChange={handleChange} />
    </label>

    <label>
      Physical Activity:
      <select name="physicalActivity" value={userData.physicalActivity} onChange={handleChange}>
        <option value="">--select--</option>
        <option value="LOW">Low</option>
        <option value="LIGHT">Light</option>
        <option value="MODERATE">Moderate</option>
        <option value="HIGH">High</option>
        <option value="EXTREME">Extreme</option>
      </select>
    </label>

    <label>
      Gender:
      <select name="gender" value={userData.gender} onChange={handleChange}>
        <option value="">--select--</option>
        <option value="MALE">Male</option>
        <option value="FEMALE">Female</option>
        <option value="OTHER">Other</option>
      </select>
    </label>
    <button type="submit" className="submit-btn">Update</button>
  </form>
  {message && (
  <p className={`form-message ${messageType}`}>
    {message}
  </p>
  )}
  </div>
<div className="account-right">
  <h2>BMI Calculator</h2>
  <ul>
    <strong>What’s BMI?</strong>
      <p>Body Mass Index is a measurement of body fat based on a person's weight and height</p>
    <strong>How to calculate it?</strong>
      <p>BMI is calculated by dividing body mass by the square value of height</p>
  </ul>
  <button onClick={calculateBmi}>Calculate!</button>

  {bmiMessage && (
    <p className={`form-message ${bmiMessageType}`}>
      {bmiMessage}
    </p>
  )}

  {bmi && (
    <div className="bmi-result">
      <p>Your BMI: {bmi}</p>
      <p>Category: {bmiCategory}</p>
    </div>
  )}
</div>
</div>
  )
}

export default AccountForm