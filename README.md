# City Autocomplete Input

A React input with **inline ghost-text autocomplete** for Iranian city names: as you type, the rest of the best-matching city is shown as a suggestion you can accept with a single key press.

![Demo](input_mask.gif)

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

## ✨ Features

- Inline completion shown as dimmed ghost text inside the input
- Accept the suggestion with **Tab**, **Enter** or **ArrowRight**
- Suggestion list filtered as you type (from `src/cities.json`)
- Prefix matching first, then a **Levenshtein-distance** fallback for fuzzy matches (tolerates typos)
- Keyboard-friendly: ghost text is shown only while the caret is at the end of the value

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

## 📁 Project structure

```
src/
  App.jsx        # Autocomplete logic: filtering, ghost text, keyboard handling, distance fallback
  main.jsx       # Presentational <Input /> component
  cities.json    # Iranian cities dataset
  index.css      # Input styles
```

## 📬 Contact

- GitHub: [@panteasaie](https://github.com/panteasaie)
- LinkedIn: [Pantea Saei](https://www.linkedin.com/in/pantea-saei-0158b3274)

## 📄 License

[MIT](LICENSE)
