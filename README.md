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
