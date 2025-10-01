import React, { useReducer } from "react";
import './main.css';
import BookingForm from "./Bookinpage";

const initializeTimes = () => {
    return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]
};

const timesReducer = (state, action) => {
    switch(action.type) {
        case 'Update_times' :
            return state;

        case 'Set_times':
            return action.payload;

        default:
            return state;
    }
};

const Main = () => {
    const [availableTimes, dispatch] = useReducer(timesReducer, initializeTimes());

    const updateTimes = (selectedDate) => {
        const newAvailableTimes = ["18:00"];
        dispatch({ type: 'Set_times', payload: newAvailableTimes });
    }

    return (
        <main>
            <div className="flex-container">
                <h1 className="flex-item">Little Lemon Chicago</h1>
                <h2 className="flex-item">Reservation</h2>
                 <BookingForm availableTimes={availableTimes} updateTimes={updateTimes} />
                <button className="flex-item">Reserve a table</button>
                <img alt="reserve a table" src="/photos/restaurant.jpg"></img>
            </div>
        </main>
    );
};

export default Main;