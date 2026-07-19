# Gametype 🎯

A serverless, premium, paper-like speed typing game inspired by **Monkeytype** and styled after the **Anthropic.com** editorial aesthetic.

## ✨ Features

- **Smooth animated cursor** which glides smoothly between letters.
- **Pace Caret (Ghost Line)** which guides you visually based on a target WPM speed.
- **High-accuracy stats calculation** tracking net WPM, raw WPM, accuracy %, and character counts.
- **No-login statistics persistence** using your browser's local storage.
- **Performance timeline sparkline** showing WPM progress over time using Recharts.
- **Minimal, distraction-free interface** that automatically keeps focused to let you start typing instantly.
- **Shortcuts**: Press `Tab` or `Esc` to instantly restart with a new word pool.

## 🚀 GitHub Pages Deployment

This project uses zero dependencies or build scripts, loading React 18 and components dynamically via CDNs. It is optimized to run natively as a static site hosted directly out of a GitHub repository.

1. Push these files directly to a new repository named `gametype` on your GitHub account.
2. In your repository settings, go to **Settings** → **Pages** → **Source**, select `main` (or master) and choose the `/ (root)` folder.
3. Your site will immediately be live at `https://yourusername.github.io/gametype`.

*Note: The `.nojekyll` file included in this directory ensures GitHub Pages serves Babel JSX scripts properly.*
