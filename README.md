# Star Wars Character Quiz

An interactive personality quiz that determines which Star Wars character you are based on your answers. Built with semantic HTML, CSS, and vanilla JavaScript, this project demonstrates form handling, dynamic scoring logic, and intentional edge-case management.

## Live Demo

[Add your deployed link here]

---

## Project Overview

This quiz presents users with five multiple-choice questions. Each answer corresponds to a specific character value. When the form is submitted:

- The selected answers are collected using the `FormData` API.
- Scores are dynamically tallied in a JavaScript object.
- The character with the highest score is determined.
- Tie logic is handled intentionally to improve user experience.

The result is displayed dynamically without refreshing the page.

---

## Features

- Semantic HTML structure using `<fieldset>` and `<legend>`
- Accessible radio inputs with required validation
- JavaScript form submission handling
- Dynamic score calculation
- Custom tie-handling logic
- Conditional result rendering
- Clean, readable vanilla JavaScript

---

## Tie Logic Design

Because the quiz includes:

- 5 questions  
- 5 possible character outcomes  

Only two tie scenarios are mathematically possible:

1. Two-way tie → User receives a hybrid character result  
2. Five-way tie (one of each selected) → User is labeled a unique character  

Three- or four-way ties are impossible given the scoring constraints. This intentional logic prevents ambiguous results and improves clarity in the user experience.

---

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- FormData API
- DOM manipulation

---

## What I Practiced

- Working with `FormData` to collect user input
- Dynamically constructing and iterating over objects
- Handling deterministic tie-breaking
- Improving UX through explicit edge-case handling
- Writing cleaner, more maintainable JavaScript logic

---

## Future Improvements

- Add animations for result reveal
- Add character images dynamically
- Store past quiz results in localStorage
- Add a replay/reset button with smooth transitions
- Deploy with a shareable result link

---

## Author

Built by Jenae Caporale  
Front-End Developer focused on creative, user-centered experiences.