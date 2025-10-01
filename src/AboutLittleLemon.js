import React from "react";
import './AboutLittleLemon.css';

const AboutLittleLemon = () => {
    return(
        <div className="about">
            <div className="about-text">
                <h1 className="abput-title">Little Lemon Chicago</h1>
                <p className="about-description">Welcome to Little Lemon, a cozy neighborhood bistro where tradition meets creativity.<br></br>
                    Located in the heart of Chicago, Little Lemon is a family-owned restaurant that brings <br></br>
                    the vibrant flavors of the Mediterranean to your table. Inspired by the rich culinary heritage<br></br>
                    of Southern Europe, our menu offers a fresh take on classic dishes using locally sourced ingredients and seasonal produce.
                    </p>
                <p className="about-description">Our menu blends traditional recipes with a modern twist, using locally sourced, seasonal ingredients to create flavorful dishes that feel both familiar and new. <br></br>
                    Whether you're here for a quick lunch, a family dinner, or a special occasion, we aim to make every visit memorable.<br></br>
                    At Little Lemon, we believe great food brings people together. Our warm atmosphere, friendly staff, and passion for hospitality make us a place where guests feel at home from the very first bite.<br></br>
                    Come join us and taste the sunshine — one dish at a time.</p>
            </div>
            <div className="about-images">
                <img className="about-photo" alt="about us" src="/photos/restaurant chef B.jpg"></img>
                <img className="about-photo" alt="about us" src="/photos/Mario and Adrian b.jpg"></img>
            </div>
        </div>
    );
};

export default AboutLittleLemon;