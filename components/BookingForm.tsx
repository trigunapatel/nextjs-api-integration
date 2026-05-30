"use client";
import { useState } from "react";

// A small self-contained form with NO API / router / toast.
// It just validates its own fields and shows a confirmation message.
// Perfect for learning how to test React components.

type Errors = {
  name?: string;
  email?: string;
  guests?: string;
};

const BookingForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState("1");
  const [errors, setErrors] = useState<Errors>({});
  const [confirmation, setConfirmation] = useState("");

  const validate = (): Errors => {
    const next: Errors = {};

    if (!name.trim()) {
      next.name = "Name is required";
    }

    // Very small email check: must contain something@something.something
    if (!email.trim()) {
      next.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      next.email = "Please enter a valid email";
    }

    const guestCount = Number(guests);
    if (!guests.trim() || Number.isNaN(guestCount) || guestCount < 1) {
      next.guests = "Guests must be at least 1";
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmation("");

    const validationErrors = validate();
    setErrors(validationErrors);

    // If there are no errors, "book" the table.
    if (Object.keys(validationErrors).length === 0) {
      setConfirmation(`Thanks ${name}, a table for ${guests} is booked!`);
    }
  };

  return (
    <div className="px-4 py-4 max-w-96 mx-auto">
      <div className="text-xl font-bold mb-4">Book a Table</div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label htmlFor="name" className="text-sm mb-1 block">
            Name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="border h-9 w-full outline-0 p-3"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name}</p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="text-sm mb-1 block">
            Email
          </label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="border h-9 w-full outline-0 p-3"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="guests" className="text-sm mb-1 block">
            Guests
          </label>
          <input
            id="guests"
            type="number"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="border h-9 w-full outline-0 p-3"
          />
          {errors.guests && (
            <p className="text-red-500 text-sm">{errors.guests}</p>
          )}
        </div>

        <div className="mb-4">
          <button type="submit" className="bg-blue-500 p-2 text-white">
            Book
          </button>
        </div>
      </form>

      {confirmation && <p className="text-green-600">{confirmation}</p>}
    </div>
  );
};

export default BookingForm;
