# Interactive Age Calculator

A clean, responsive web application that calculates a user's age from their birth year and displays the result dynamically.

## Features

- Numeric input field for entering a birth year
- **Calculate** button and `Enter` key support
- Input validation for empty values, non-integer inputs, future years, and years before `1900`
- Dynamically creates and displays the result in a new `<p>` element
- Accessible feedback using `aria-live="polite"`
- Responsive design for desktop and mobile screens

## Project Structure

```text
age-calculator/
├── index.html   # Page markup (input, button, and result container)
├── style.css    # Styling and responsive layout
├── script.js    # Age calculation, validation, and DOM updates
└── README.md    # Project documentation
```

## How It Works

1. The user enters their birth year in the input field.
2. On clicking the **Calculate** button (or pressing `Enter`), the script reads and validates the input value.
3. It calculates the age using `currentYear - birthYear`.
4. The result (or validation error message) is rendered inside a newly created paragraph (`<p>`) element in the result container.

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/vinantrathod2-hub/age-calculator.git
   ```
2. Open the project folder:
   ```bash
   cd age-calculator
   ```
3. Open `index.html` in any modern web browser.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
