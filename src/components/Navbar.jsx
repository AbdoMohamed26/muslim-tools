import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <h1>التوبة</h1>
            </div>
            <ul className="navbar-links">
                <li><a href="#home">الرئيسية</a></li>
                <li><a href="#Azkar">الاذكار</a></li>
                <li><a href="#Qabla">القبلة</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;