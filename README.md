# Gametype 🎯

A serverless, premium, paper-like speed typing game inspired by **Monkeytype** and styled after the **Anthropic.com** editorial aesthetic.

## ✨ Features

- **Smooth animated cursor** which glides smoothly between letters.
- **Pace Caret (Ghost Line)** which guides you visually based on a target WPM speed.
- **High-accuracy stats calculation** tracking net WPM, raw WPM, accuracy %, and character counts.
- **No-login statistics persistence** using your browser's local storage.
- **Performance timeline sparkline** showing WPM progress over time (highly accurate 1s sampling interval).
- **Auto-Scrolling Line Center**: Translates rows vertically to keep your active typing line locked in the center of the display.
- **Mobile Keyboard Toggle Support**: Clickable toggle button in the header bar designed to trigger OS virtual keyboards on iOS and Android.
- **Stop on Error Modes**: 
  - `letter`: Prevents typing forward until mistakes are fixed.
  - `word`: Blocks spacebar word advancement if mistakes remain.
- **Confidence Modes**:
  - `on (word)`: Restricts backspace deletion to the active word bounds.
  - `max (no backspace)`: Disables backspace key entirely.
- **Custom Content Options**: Dynamic punctuation and numbers injection.
- **Typing Shortcuts**: Press `Tab` or `Esc` to instantly restart. Press `Ctrl + Backspace` to delete the active word.

## 🚀 GitHub Pages Deployment

This project uses zero dependencies or build scripts, loading React 18 and components dynamically via CDNs. It is optimized to run natively as a static site hosted directly out of a GitHub repository.

1. Push these files directly to a new repository named `gametype` on your GitHub account.
2. In your repository settings, go to **Settings** → **Pages** → **Source**, select `main` (or master) and choose the `/ (root)` folder.
3. Your site will immediately be live at `https://yourusername.github.io/gametype`.

*Note: The `.nojekyll` file included in this directory ensures GitHub Pages serves Babel JSX scripts properly.*
