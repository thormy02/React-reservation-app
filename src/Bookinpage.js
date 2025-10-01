import { useState } from "react";
import React from "react";
import './Bookinpage.css';

const BookingForm = ({ availableTimes, updateTimes }) => {
    const [values, setValues] = useState ({
        date: '',
        time: '',
        guests: 1,
        occasion: '',
    });

    const handleChanges = (e) => {
        setValues({...values,[e.target.name]: e.target.value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(values);
    };

    const resetFun = () => {
        setValues({
        date: '',
        time: '',
        guests: 1,
        occasion: '',
    })
    }

    return(
        <div className="container">
            <h1>reservation</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="res-date">Choose date</label>
                <input
                type="date"
                id="res-date"
                name="date"
                onChange={handleChanges}
                required
                value={values.date}>
                </input>

                <label htmlFor="res-time">Choose time</label>
                <select
                id="res-time"
                name="time"
                onChange={handleChanges}
                required
                value={values.time}>
                    <option value="">Select time</option>
                    {availableTimes.map((time) => (
                    <option data-testid="time" key={time} value={time}>{time}</option>
                    ))}
                </select>

                <label htmlFor="guests">Number of guests</label>
                <input
                type="number"
                placeholder="1"
                min="1"
                max="10"
                id="guests"
                name="guests"
                onChange={handleChanges}
                required
                value={values.guests}>
                </input>

                <label htmlFor="occasion">Occasion</label>
                <select
                id="occasion"
                name="occasion"
                onChange={handleChanges}
                value={values.occasion}>
                    <option value="">Select occasion</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                </select>

                <input type="submit" value="Make Your reservation"></input>
                <input type="button" value="Reset" onClick={resetFun}></input>
            </form>
        </div>
    );
};

export default BookingForm;