import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3> التوبة </h3>
                    <p> التوبة الى الله عز و جل و الى المولى الاول و الاخر </p>
                </div>
                <div className="footer-section">
                    <h4>تواصل معنا</h4>
                    <ul>
                        <li><a href="#Facebook">Facebook</a></li>
                        <li><a href="#Instagram">Instagram</a></li>
                        <li><a href="#X">X</a></li>
                        
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>الهدف من الموقع</h4>
                    <p> صدقة جارية عني و عن كل اهلي و احبائي</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 التوبة. جميع الحقوق محفوظة.</p>
            </div>
        </footer>
    );
};

export default Footer;
