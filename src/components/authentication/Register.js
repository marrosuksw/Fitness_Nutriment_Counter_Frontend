import React, { useState } from 'react';
import api from '../../api/axiosConfig';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
const Register = () => {
    const [formData, setFormData] = useState(
          {
          username: "",
          password: "",
          weight: "",
          height: "",
          age: "",
          physicalActivity: "",
          gender: ""}
    );
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState([]);
  const { register}  = useAuth();
  const navigate = useNavigate();

    const handleChange = async (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

  const validateUsername = () => {
    const errors = [];

    if (formData.username.length < 3 || formData.username.length > 16) {
      errors.push('Username has to be longer than 3 characters and shorter than 16.');
    }
    if (!/^[a-zA-Z0-9]+$/.test(formData.username)) {
      errors.push('Username cannot contain whitespace and special characters.');
    }

    return errors;
  };

  const validatePassword = () => {
    const errors = [];

    if (formData.password.length < 8 || formData.password.length > 16) {
      errors.push('Password has to be at least 8 characters long and 16 characters max.');
    }
    if (!/[a-z]/.test(formData.password)) {
      errors.push('Password has to have a lowercase letter.');
    }
    if (!/[A-Z]/.test(formData.password)) {
      errors.push('Password has to have a capital letter.');
    }
    if (!/[0-9]/.test(formData.password)) {
      errors.push('Password has to contain a number.');
    }
    if (!/[!@#$%^&*()_+[\]{};':"\\|,.<>/?`~-]/.test(formData.password)) {
      errors.push('The password has to contain a special character.');
    }

    return errors;
  };

  const validatePersonalData = () => {
    const errors = [];
    if(formData.height < 0 || formData.height > 250) {
      errors.push('Invalid height.');
    }
    if(formData.weight < 0 || formData.weight > 200) {
      errors.push('Invalid weight');
    }
    if(formData.age < 15 || formData.age > 99) {
      errors.push('Age has to be greater than 0 and less than 100.');
    }
    if(!formData.physicalActivity) errors.push('Choose a physical activity level');
    if(!formData.gender) errors.push('Choose a valid gender option.');

    return errors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const usernameErrors = validateUsername();
    const passwordErrors = validatePassword();
    const personalDataErrors = validatePersonalData();
    const validationErrors = [...usernameErrors, ...passwordErrors, ...personalDataErrors];

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setStatus('');
      return;
    }

 try {
    const response = await register(formData.username, formData.password, formData.height, formData.weight,
      formData.age, formData.physicalActivity, formData.gender
    );

    if (response.status === 201) {
      setStatus('Registered successfully');
      setErrors([]);
      navigate("/"); 
    } else if (response.status === 400) {
      setStatus('User already exists.');
      setErrors([]);
    } else {
      setStatus('Unexpected server response.');
      setErrors([]);
    }
  } catch (err) {
    console.error(err);
    setStatus('Server error');
    setErrors([]);
  }
  };

  return (
    <div className='login-page'>
        <div className='login-container'>
            <form onSubmit={handleRegister} className='login-form'>
            <h2>Sign up</h2>
            <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
            />
            <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
            />
            <input
              type="number"
              name="height"
              placeholder="Height (cm)"
              value={formData.height}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="styled-select">
              <option value="">Select gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
            <select
              name="physicalActivity"
              value={formData.physicalActivity}
              onChange={handleChange}
              required
              className="styled-select">
                <option value="">Select activity level</option>
                <option value="LOW">Low</option>
                <option value="LIGHT">Light</option>
                <option value="MODERATE">Moderate</option>
                <option value="HIGH">High</option>
                <option value="EXTREME">Extreme</option>
              </select>

            <button type="submit">Create an account</button>

            {errors.length > 0 && (
                <ul style={{ color: 'red' }}>
                {errors.map((err, idx) => <li key={idx}>{err}</li>)}
                </ul>
            )}

            {status && <p style={{ color: 'green' }}>{status}</p>}
            <p className="form-footer">
                <Link to="/login">Already have an account? Sign in</Link>
            </p>
            </form>
        </div>
    </div>
  );
};

export default Register;