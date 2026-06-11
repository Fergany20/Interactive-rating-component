# Frontend Mentor - Interactive Rating Component Solution

This is a premium and fully responsive solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxAxH136).

## 🚀 Live Demo
🔗 **[View Live Site](https://fergany20.github.io/Interactive-rating-component/)**

---

## 📌 Table of Contents
- [The Challenge](#the-challenge)
- [Features](#features)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
- [Author](#author)

---

## 🎯 The Challenge
Users should be able to:
- Select and submit a number rating from 1 to 5.
- See the "Thank you" card state after submitting a rating with the correct score displayed.
- See hover and focus states for all interactive elements on the page.
- Navigate and interact with the component using only a keyboard.

---

## ✨ Features
- **Dynamic State Management:** Separated the rating selection logic from the submit execution using a global state configuration in vanilla JavaScript.
- **Fluid Typography:** Leveraged CSS `clamp()` for responsive font sizes and paddings, providing a seamless mobile and desktop layout transition.
- **Clean UI States:** Implemented smooth `:focus-visible` and `.active` classes via Sass for enhanced user experience and web accessibility (a11y).

---

## 🛠️ My Process

### Built With
- **Semantic HTML5** Markup
- **Sass (SCSS)** - Custom Fluid Architecture
- **Flexbox & CSS Grid**
- **Vanilla JavaScript** (DOM Manipulation & State Management)

### 🧠 What I Learned

In this project, I mastered the concept of **Global Scope State Management** in JavaScript. Instead of using nested event listeners (which multiply dynamically and cause logical bugs), I cached the user's input inside a global variable and independent listener tracking:

```javascript
// Caching the selection globally (State)
let resultcard = null;

btn.addEventListener('click', () => {
    resultcard = btn.textContent;
});

// Executing the state injection on submit
submitBtn.addEventListener('click', () => {
    if (resultcard == null) return alert('Please select a rating');
    rating.textContent = `You selected ${resultcard} out of 5`;
});