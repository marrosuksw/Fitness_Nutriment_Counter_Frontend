import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import '../../styles/LoginForm.css';

const LoginForm = () => {

    const { login } = useAuth();
    const [formData, setFormData] = useState(
        {username: "", password: ""}
    );
    const [hasError, setHasError] = useState(false);
    const navigate = useNavigate();

    const handleChange = async (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const checkIfAnyFieldsEmpty = () => {

        if(!formData.username.trim() || !formData.password.trim()) {
            setHasError(true);
            console.log("empty credentials.");
        }
    }

    const handleSubmit = async (e) => {
        checkIfAnyFieldsEmpty();
        e.preventDefault();
        try {
            const result = await login(formData.username, formData.password);
            if(result.success){
                setHasError(false);
                navigate("/home");
            }
            else {
                setHasError(true)
                console.log("login failed.");
            }
        }
        catch(err){
            setHasError(true);
            console.log("there was an expected error with the login form.", err)
        }
    }
  return (
    <div className='login-page'>
        <div className="login-container">
            <form onSubmit={handleSubmit} className='login-form'>
                <h2>Sign in</h2>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className={hasError ? 'error' : ''}
                />
                {hasError && <p className='error-message'>Enter correct username</p>}
                <input
                    type="password"
                    name="password"
                    placeholder='Password'
                    value={formData.password}
                    onChange={handleChange}
                    className={hasError ? 'error' : ''}
                />
                {hasError && <p className='error-message'>Enter correct password</p>}
                <button type='submit'>Sign in</button>
                <p className="form-footer">
                    <Link to="/register">Don't have an account? Sign up</Link>
                </p>
            </form>
        </div>
    </div>
  )
}

export default LoginForm