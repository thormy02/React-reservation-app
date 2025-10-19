import React from "react";
import BookingForm from "./Bookinpage";
import { render, fireEvent, screen } from "@testing-library/react";

// Mock data and functions
const mockUpdateTimes = jest.fn();
const mockSubmitAPI = jest.fn();
const mockAvailableTimes = ["17:00", "18:00", "19:00", "20:00", "21:00"];

global.fetchAPI = jest.fn((date) => {
    return mockAvailableTimes;
});

const renderBookingForm = () => {
    return render(
        <BookingForm
            availableTimes={mockAvailableTimes}
            updateTimes={mockUpdateTimes}
            submitAPI={mockSubmitAPI}
        />
    );
};


describe('HTML5 Validation Attributes', () => {

    test('Date input has required attribute', () => {
        renderBookingForm();
        const dateInput = screen.getByLabelText(/Choose date/i);
        expect(dateInput).toBeRequired();
        expect(dateInput).toHaveAttribute('type', 'date');
    });

    test('Time select has required attribute', () => {
        renderBookingForm();
        const timeSelect = screen.getByLabelText(/Choose time/i);
        expect(timeSelect).toBeRequired();
    });

    test('Number of guests input has required attribute', () => {
        renderBookingForm();
        const guestsInput = screen.getByLabelText(/Number of guests/i);
        expect(guestsInput).toBeRequired();
    });

    test('Occasion select has required attribute', () => {
        renderBookingForm();
        const occasionSelect = screen.getByLabelText(/Occasion/i);
        expect(occasionSelect).toBeRequired();
    });

    test('Number of guests input has correct minLength and maxLength attributes', () => {
        renderBookingForm();
        const guestsInput = screen.getByLabelText(/Number of guests/i);
        expect(guestsInput).toHaveAttribute('minLength', '1');
        expect(guestsInput).toHaveAttribute('maxLength', '10');
    });
});


describe('JavaScript Validation Logic (isFormValid)', () => {
    test('Submit button is disabled when form is incomplete (invalid state)', () => {
        renderBookingForm();
        const submitButton = screen.getByRole('button', { name: /Make Your reservation/i });

        expect(submitButton).toBeDisabled();
    });

    test('Submit button is enabled when all required fields are filled (valid state)', () => {
        renderBookingForm();
        const submitButton = screen.getByRole('button', { name: /Make Your reservation/i });

        const dateInput = screen.getByLabelText(/Choose date/i);
        const timeSelect = screen.getByLabelText(/Choose time/i);
        const guestsInput = screen.getByLabelText(/Number of guests/i);
        const occasionSelect = screen.getByLabelText(/Occasion/i);

        fireEvent.change(dateInput, { target: { value: '2025-12-31', name: 'date' } });
        fireEvent.change(timeSelect, { target: { value: '18:00', name: 'time' } });
        fireEvent.change(guestsInput, { target: { value: '4', name: 'guests' } });
        fireEvent.change(occasionSelect, { target: { value: 'Birthday', name: 'occasion' } });

        expect(submitButton).toBeEnabled();
    });
});


test('Available times update when date changes', () => {

    const { getByTestId } = render(
        <BookingForm
            availableTimes={mockAvailableTimes}
            updateTimes={mockUpdateTimes}
            submitAPI={mockSubmitAPI}
        />
    );

    const comboFechas = getByTestId("fecha");
    const testDate = "2025-10-15";

    fireEvent.change(comboFechas, { target: { value: testDate, name: 'date' } });
    expect(mockUpdateTimes).toHaveBeenCalledTimes(1);
    expect(mockUpdateTimes).toHaveBeenCalledWith(testDate);

    const comboTimes = screen.getByLabelText("Choose time");
    const firstTimeOption = comboTimes.children[1];
    expect(firstTimeOption.textContent).toBe(mockAvailableTimes[0]);

});