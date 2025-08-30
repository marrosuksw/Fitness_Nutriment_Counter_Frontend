import React from 'react'
import { useAuth } from './AuthContext'
import "../../styles/Navbar.css";

const LogOut = () => {

    const { logout } = useAuth();
    const handleLogOut = async () =>{
        logout();
    }
    return(
        <button className='signout-button' onClick={handleLogOut}>Sign Out</button>
    )

}

export default LogOut