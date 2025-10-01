import React from "react";
import './footer.css';

const Footer = () => {
    return(
        <footer>
            <img alt="dish" src="/photos/restauranfood.jpg" className="dish"></img>
            <h2 className="title1">Social links</h2>
            <ul className="list1">
                <li>Linkedin</li>
                <li>Instagram</li>
                <li>Facebook</li>
            </ul>
            <h2 className="title2">Contact</h2>
            <ul className="list2">
                <li>Gmail</li>
                <li>Phone number</li>
                <li>Address</li>
            </ul>
        </footer>
    );
};

export default Footer;