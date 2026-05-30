// ----------------------------------------------------------------------------
// WHAT THESE TOOLS DO
//   render        -> puts the component into a fake (jsdom) DOM
//   screen        -> lets us find elements the way a user would (by label, text…)
//   userEvent     -> simulates real user actions (typing, clicking)
// "@testing-library/jest-dom" (loaded in jest.setup.js) adds friendly matchers
// like toBeInTheDocument().
// ----------------------------------------------------------------------------
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "./BookingForm";

// describe() groups related tests together. The string is just a label.
describe("BookingForm", () => {
  // ------------------------------------------------------------------
  // Test 1 — RENDERING
  // The simplest kind of test: render the component and check the
  // important things are on screen.
  // ------------------------------------------------------------------
  it("renders the name, email, guests fields and a Book button", () => {
    render(<BookingForm />);

    // getByLabelText finds an <input> by its <label>. This is the
    // recommended query because it tests accessibility too.
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Guests")).toBeInTheDocument();

    // getByRole("button", { name: ... }) finds the submit button by its text.
    expect(screen.getByRole("button", { name: "Book" })).toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // Test 2 — VALIDATION (empty form)
  // Submitting with empty fields should show the "required" errors and
  // NOT show a confirmation.
  // ------------------------------------------------------------------
  it("shows required errors when submitting an empty form", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    // Clear the default "1" in guests so it is empty too.
    await user.clear(screen.getByLabelText("Guests"));
    await user.click(screen.getByRole("button", { name: "Book" }));

    // queryByText returns null if not found (instead of throwing), which is
    // handy, but here the text IS present, so getByText is fine.
    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Guests must be at least 1")).toBeInTheDocument();

    // No success message should appear. queryByText returns null -> not present.
    expect(screen.queryByText(/is booked/)).not.toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // Test 3 — VALIDATION (bad email)
  // A filled name + a malformed email should show the "valid email" error.
  // ------------------------------------------------------------------
  it("shows an invalid-email error for a malformed email", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    await user.type(screen.getByLabelText("Name"), "Triguna");
    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Book" }));

    expect(
      screen.getByText("Please enter a valid email")
    ).toBeInTheDocument();
    // Name was valid, so its error must NOT be shown.
    expect(screen.queryByText("Name is required")).not.toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // Test 4 — HAPPY PATH
  // Fill everything correctly -> we get the confirmation message and
  // no error messages.
  // ------------------------------------------------------------------
  it("shows a confirmation when the form is valid", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    await user.type(screen.getByLabelText("Name"), "Triguna");
    await user.type(screen.getByLabelText("Email"), "triguna@example.com");
    await user.clear(screen.getByLabelText("Guests"));
    await user.type(screen.getByLabelText("Guests"), "4");
    await user.click(screen.getByRole("button", { name: "Book" }));

    expect(
      screen.getByText("Thanks Triguna, a table for 4 is booked!")
    ).toBeInTheDocument();

    // querySelector via container is possible, but the simplest check:
    // none of the error strings should be on screen.
    expect(screen.queryByText("Name is required")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Please enter a valid email")
    ).not.toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // Test 5 — TYPING UPDATES THE INPUT
  // A tiny test proving the controlled input reflects what we type.
  // ------------------------------------------------------------------
  it("updates the name field as the user types", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    const nameInput = screen.getByLabelText("Name") as HTMLInputElement;
    await user.type(nameInput, "Hello");

    expect(nameInput).toHaveValue("Hello");
  });
});
