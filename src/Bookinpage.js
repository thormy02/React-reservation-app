import { useEffect, useState } from "react";
import React from "react";
import './Bookinpage.css';

const BookingForm = ({ availableTimes, updateTimes, submitAPI, selectedDate }) => {
    const [values, setValues] = useState ({
        date: '',
        time: '',
        guests: 1,
        occasion: '',
    });

    const handleChanges = (e) => {
        setValues({...values,[e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const success = await submitAPI(values);
            if (success) {
                alert('Reservation submitted succesfully!');
                resetFun();
            } else {
            alert('Failed to submit reservation. Please try again.');
            }
        } catch (error) {
            console.error('submission failed', error);
            alert('An error ocurred during submission');
        }
    };

    const resetFun = () => {
        setValues({
        date: '',
        time: '',
        guests: 1,
        occasion: '',
    })
    }

    useEffect(() => {
        if (selectedDate) {
            setValues(prev => ({
                ...prev,
                date: selectedDate.toISOString().split('T')[0],
            }));
        }
    }, [selectedDate]);

      const isFormValid = values.time !== '' && values.date !== '' && values.guests !== '' && values.occasion !== '';

    return(
        <div className="container">
            <h1>Reserve a table</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="res-date">Choose date</label>
                <input
                data-testid="fecha"
                type="date"
                id="res-date"
                name="date"
                onChange={(e) => {
                    handleChanges (e);
                    updateTimes(e.target.value);
                }}
                required
                value={values.date}
                >
                </input>
                <label htmlFor="res-time">Choose time</label>
                <select
                id="res-time"
                name="time"
                onChange={handleChanges}
                required
                value={values.time}>
                    <option value="">Select time</option>
                    {availableTimes?.map((time) => (
                    <option data-testid="time" key={time} value={time}>{time}</option>
                    ))}
                </select>

                <label htmlFor="guests">Number of guests</label>
                <input
                type="number"
                placeholder="Please select guests"
                id="guests"
                name="guests"
                onChange={handleChanges}
                required
                minLength="1"
                maxLength="10"
                value={values.guests}>
                </input>

                <label htmlFor="occasion">Occasion</label>
                <select
                id="occasion"
                name="occasion"
                required
                onChange={handleChanges}
                value={values.occasion}>
                    <option value="">Select occasion</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                </select>

                <input type="submit" value="Make Your reservation" disabled={!isFormValid}></input>
                <input type="button" value="Reset" onClick={resetFun}></input>
            </form>
        </div>
    );
};

export default BookingForm;