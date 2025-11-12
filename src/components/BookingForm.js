import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const times = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
];

const BookingSchema = Yup.object().shape({
  date: Yup.date()
    .transform((value, originalValue) => {
      // Convert YYYY-MM-DD string to a Date object
      return originalValue ? new Date(originalValue) : value;
    })
    .required("Please choose a date")
    .min(new Date(new Date().setHours(0, 0, 0, 0)), "Date cannot be in the past"),
  time: Yup.string().required("Please choose a time"),
  guests: Yup.number()
    .required("Please enter number of guests")
    .min(1, "At least 1 guest")
    .max(10, "Maximum 10 guests"),
  name: Yup.string().required("Please enter your name").min(2, "Too short"),
  email: Yup.string().required("Please enter your email").email("Invalid email address"),
});


export default function BookingForm() {
  const [confirmation, setConfirmation] = useState(null);

  return (
    <div>
      <Formik
        initialValues={{ date: "", time: "", guests: 2, occasion: "", name: "", email: "" }}
        validationSchema={BookingSchema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          setTimeout(() => {
            setConfirmation(values);
            setSubmitting(false);
            // Optionally reset form:
            // resetForm();
          }, 400);
        }}
      >
        {({ isSubmitting, values }) => (
          <Form className="booking-form" aria-labelledby="booking-heading">
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="date">Date *</label>
                <Field id="date" name="date" type="date" aria-required="true" />
                <ErrorMessage name="date" component="div" className="error" />
              </div>

              <div className="form-field">
                <label htmlFor="time">Time *</label>
                <Field as="select" id="time" name="time" aria-required="true">
                  <option value="">Select a time</option>
                  {times.map((t) => (
                    <option value={t} key={t}>{t}</option>
                  ))}
                </Field>
                <ErrorMessage name="time" component="div" className="error" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="guests">Guests *</label>
                <Field id="guests" name="guests" type="number" min="1" max="10" />
                <ErrorMessage name="guests" component="div" className="error" />
              </div>

              <div className="form-field">
                <label htmlFor="occasion">Occasion (optional)</label>
                <Field id="occasion" name="occasion" as="select">
                  <option value="">None</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Business</option>
                </Field>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Your name *</label>
                <Field id="name" name="name" placeholder="Full name" />
                <ErrorMessage name="name" component="div" className="error" />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email *</label>
                <Field id="email" name="email" type="email" placeholder="you@example.com" />
                <ErrorMessage name="email" component="div" className="error" />
              </div>
            </div>

            <div style={{display:'flex',gap:12,alignItems:'center',marginTop:6}}>
              <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Booking..." : "Reserve Table"}</button>
              <div aria-live="polite" style={{marginLeft:12}}>
                {isSubmitting && <span>Processing…</span>}
              </div>
            </div>
          </Form>
        )}
      </Formik>

      {confirmation && (
        <div className="confirmation" role="status" aria-live="polite">
          <strong>Booking confirmed</strong>
          <p>
            {confirmation.name} — {confirmation.guests} guest(s) on {confirmation.date} at {confirmation.time}.
            {confirmation.occasion ? ` Occasion: ${confirmation.occasion}.` : ""}
            A confirmation email would be sent to {confirmation.email}.
          </p>
        </div>
      )}
    </div>
  );
}
