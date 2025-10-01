import React from "react";
import BookingForm from "./Bookinpage";
import { render } from "@testing-library/react";

test('Renders the BookingForm availableTimes', () => {
    // Renderiza el componente BookingForm
    const {getByTestId} = render(<BookingForm availableTimes={["18:00"]} updateTimes={() => {}} />);

    // Busca el elemento que contiene el texto "Book Now"
    const option = getByTestId("time");

    const optionValue = option.value;

    // Verifica que el elemento esté en el documento
    expect(optionValue).toEqual("18:00");
});

