Understanding Props Drilling in React

In React, props drilling happens when data is passed from a parent component down through multiple nested components, even though only the deepest child actually needs it.

🔍 Why is it a problem?

Adds unnecessary complexity

Makes code harder to maintain

Forces intermediate components to handle unused props

✅ Better approaches:

Context API – share state without drilling

State management libraries like Redux, Zustand, Recoil

Custom hooks for clean & reusable logic

💡 Think of it like passing a note through 5 people just to reach the one person who actually needs it. Context lets you hand it over directly.

📂 My React Project Structure (using Vite):

Components: Box1.jsx, Box2.jsx, Box3.jsx, Box4.jsx, and App.jsx – each handling different UI parts.

Data Handling: api.json & Api1.json provide local JSON data for rendering UI elements.

Styling: App.css ensures a clean and consistent design.

Config & Assets:

vite.config.js → Vite configuration

.gitignore → ignores unnecessary files in Git

eslint.config.js → code quality & linting

public/vite.svg → image asset

README.md → project documentation