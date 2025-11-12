import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import BookingForm from "../BookingForm";

test("renders booking form", () => {
  render(<BookingForm />);
  expect(screen.getByLabelText(/Date \*/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Time \*/i)).toBeInTheDocument();
});

test("shows validation errors on empty submit", async () => {
  render(<BookingForm />);
  const button = screen.getByRole("button", { name: /Reserve Table/i });
  fireEvent.click(button);

  await waitFor(() => {
    expect(screen.getByText(/Please choose a date/i)).toBeInTheDocument();
    expect(screen.getByText(/Please choose a time/i)).toBeInTheDocument();
  });
});

test("submits a valid booking and shows confirmation", async () => {
  render(<BookingForm />);
  const date = screen.getByLabelText(/Date \*/i);
  const time = screen.getByLabelText(/Time \*/i);
  const guests = screen.getByLabelText(/Guests \*/i);
  const name = screen.getByLabelText(/Your name \*/i);
  const email = screen.getByLabelText(/Email \*/i);
  const button = screen.getByRole("button", { name: /Reserve Table/i });

  // set values (choose a date in the future)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const iso = tomorrow.toISOString().split('T')[0];
  fireEvent.change(date, { target: { value: iso }});
  fireEvent.change(time, { target: { value: "18:00" }});
  fireEvent.change(guests, { target: { value: 2 }});
  fireEvent.change(name, { target: { value: "Test User" }});
  fireEvent.change(email, { target: { value: "test@example.com" }});

  fireEvent.click(button);

  // confirmation appears
  await waitFor(() => {
    expect(screen.getByText(/Booking confirmed/i)).toBeInTheDocument();
    expect(screen.getByText(/Test User/)).toBeInTheDocument();
  });
});
