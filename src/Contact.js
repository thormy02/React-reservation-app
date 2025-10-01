import React from "react";
import './Contact.css';

function Contact() {
    return(
        <div className="Contact-me">
        <h1 className="title">Contact</h1>
        <div className="contact">
            <h2>Address</h2>
            <h2>Gmail</h2>
            <h2>Number</h2>
        </div>
        <div className="information">
            <p>C/bilbao N68</p>
            <p>LittleLemon@u.es</p>
            <p>+55 666 666 55</p>
        </div>
        </div>
    );
};

export default Contact;