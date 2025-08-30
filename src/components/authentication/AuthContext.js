import React, { createContext, useContext, useState, useEffect } from 'react';
import api from "../../api/axiosConfig";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(false);  

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get("user/me");
        console.log("going in auth use effect user/me");
        if(response.status === 200) {
          console.log("200")
          setIsAuthenticated(true);
        } else {
          console.log("useEffect try-else")
          setIsAuthenticated(false);
        }
      }
      catch (error) {
        console.log("checkAuth useEffect catch section")
        setIsAuthenticated(false);
      } finally {
        console.log("final section")
        setIsLoading(true);
      }
    };
    checkAuth();
  }, []);

  const register = async (username, password, height, weight, age, physicalActivity, gender) => {
  try {
    const response = await api.post("user/register", {
        username, 
        password,       
        personalDataDTO: {
          height,
          weight,
          age,
          physicalActivity,
          gender
      } });
    return response;
  } catch (err) {
    return err.response || { status: 500 }; 
  }
};

  const login = async (username, password) => {
    try {
      const response = await api.post("/user/login", { username, password }
      );

      if (response.status === 200) {
        setIsAuthenticated(true);
        console.log(response);
        return { success: true };
      } 
      else {
        return { success: false };
      }

    } catch (err) {
      console.log("Login error:", err);
      return { success: false };
    }
  };

  const logout = async () => {
    const response = await api.post("/user/logout");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);