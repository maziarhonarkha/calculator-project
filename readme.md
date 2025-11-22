🧮 JavaScript Calculator Project

Two complete implementations of a calculator built during my JavaScript learning process (Odin Project + personal practice).
This repository contains two different approaches:

📌 1. Functional Calculator (Basic Logic)

Located in: /basic-calculator
Implemented purely with JavaScript functions (add, subtract, multiply, divide, operate)

- No DOM manipulation — only logic
- Includes a simple test setup (optional)
- Demonstrates understanding of:
- functions
- control flow
- pure operations
- modular structure

This version is useful for understanding how a calculator thinks before connecting it to UI.

📌 2. DOM-Based Calculator (Full UI)

Located in: /dom-calculator
Built with HTML + CSS + JavaScript (DOM manipulation)
Supports:

- number buttons
- operators
- equals
- clear
- backspace
- Designed as a real interactive calculator

Demonstrates understanding of:
- query selectors
- event listeners
- state handling (operands, operator, reset logic)
- updating the display

This is the visual, browser-ready version.


⭐ Why Two Versions?
Because they show two different skill sets:

✔ Version 1 → Logic & Algorithms

Understanding how numeric operations work at a functional level.

✔ Version 2 → DOM & User Interaction

Connecting logic to UI, state management, events, and browser rendering.

📦 How to Run
- Basic version:
node calculator.js
(or run calculator.spec.js):
npm test

- DOM version:
Simply open:
dom-calculator/index.html
in your browser.


📚 Technologies Used
- JavaScript (ES6+)
- HTML5
- CSS3
- Node.js (optional, for logic tests)
- Jest (optional, for practice)


- This project was completed as part of the Odin Project Foundations curriculum.