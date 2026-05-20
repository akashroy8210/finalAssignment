import React, { useState } from 'react'
function Navbar({ setNav }) {
    const [isOpen, setIsOpen] = useState(false)
    const handleMenu = () => {
        const navBar = document.querySelector(".nav-bar")
        if (isOpen) {
            setIsOpen(false)
            navBar.classList.remove("hidden")
            return;
        } else {
            navBar.classList.add("hidden")
            setIsOpen(true)
            return;
        }
        // Navbar.classlist.add("hidden")
    }
    

    return (
        <nav>
            <div className='logo'>
                <h1>Logo</h1>
                <div className='menu'>
                    <ion-icon
                        onClick={() => handleMenu()}
                        name={!isOpen ? "close-outline" : "menu-outline"}></ion-icon>
                </div>
            </div>

            <div className='nav-bar'>
                <ul>
                    <li><a
                        onClick={() => { 
                            setNav("Home") }}
                        href="#">Home</a></li>
                    <li><a
                        onClick={() => { 
                            setNav("How It Works") }}
                        href="#">How it Works</a></li>
                    <li><a
                        onClick={() => { 
                            setNav("Features") }}
                        href="#">Features</a></li>
                    <li><a
                        onClick={() => { 
                            setNav("Pricing") }}
                        href="#">Pricing</a></li>
                    <button className='create-account-btn'>Create Account</button>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
