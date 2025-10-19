/* global fetchAPI, submitAPI */
import React, { useReducer, useState } from "react";
import './main.css';
import BookingForm from "./Bookinpage";
import { useNavigate } from "react-router-dom";


const timesReducer = (state, action) => {
    switch(action.type) {
        case 'Set_times':
            return action.payload;

        default:
            return state;
    }
};

const Main = () => {
    const [availableTimes, dispatch] = useReducer(timesReducer, []);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const navigate = useNavigate();

    const updateTimes = (date) => {
        const dateObj = new Date(date);
        setSelectedDate(dateObj);

        try{
            const times = fetchAPI(dateObj);
            dispatch({type: 'Set_times', payload: times});
        } catch(error){
            console.error('Error updating times:', error);
        }
    };


    const submitForm = async (FormData) => {
        try {
            const response = await submitAPI(FormData);
            if (response) {
                navigate('/Confirmed')
                return response;
            }
        } catch (error) {
            console.error("Form error")
        }
    };

    return (
        <main>
            <div className="flex-container">
                 <BookingForm
                 availableTimes={availableTimes}
                 updateTimes={updateTimes}
                 submitAPI={submitForm}/>
            </div>
        </main>
    );
};

export default Main;