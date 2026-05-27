<div align="center">
  <img src="icons/icon128.png" width="80" alt="WordWise Logo"/>
  <h1>WordWise – Vocabulary Builder</h1>
  <p>A Chrome extension that helps you learn new words while you browse — look up any word instantly, save it to your personal list, and quiz yourself to actually remember it.</p>
</div>

---

## Screenshots

<div align="center">
  <img src="screenshots/lookup.png" width="30%" alt="Lookup"/>
  &nbsp;&nbsp;
  <img src="screenshots/saved.png" width="30%" alt="Saved Words"/>
  &nbsp;&nbsp;
  <img src="screenshots/quiz.png" width="30%" alt="Quiz Mode"/>
</div>

> 📸 *Replace the images above by adding `lookup.png`, `saved.png`, and `quiz.png` to the `screenshots/` folder.*

---

## Features

- **Instant lookup** — Select any word on a webpage, click the extension, and get the definition immediately. No copy-pasting or new tabs.
- **Rich word data** — Every result includes part of speech, phonetic pronunciation, definition, a real example sentence, and clickable synonyms.
- **Synonym exploration** — Click any synonym chip to look that word up too.
- **Save words** — Bookmark any word to your personal list with one click. Stored locally — no account needed.
- **Quiz mode** — See a definition and recall the word. Mark yourself right or wrong. Words shuffle each round so you stay sharp.
- **Fully offline storage** — Your word list lives on your device via `chrome.storage.local`. Nothing is sent to any server except the word lookup request to the Free Dictionary API.

---

## Installation (Developer Mode)

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** using the toggle in the top-right
4. Click **Load unpacked**
5. Select the `vocab-extension` folder
6. Pin the extension to your toolbar for easy access

---

## How to Use

### Looking up a word
1. Highlight any word on a webpage
2. Click the WordWise icon in your toolbar
3. The popup auto-fills with your selected word and fetches its definition

You can also type any word directly into the search bar inside the popup.

### Saving a word
- Click the **Save** button (bookmark icon) on any lookup result
- The word, its definition, part of speech, and synonyms are saved locally

### Reviewing saved words
- Click the **Saved** tab to see your full word list
- Each card shows the word, part of speech, and definition
- Click **✕** to remove a word

### Quiz mode
- Click the **Quiz** tab
- A definition is shown — try to recall the word
- Click **Reveal Answer** to check
- Mark **✓ Got it** or **✗ Missed it** — your score is tracked per session
- Words shuffle automatically at the end of each round

---

## Tech Stack

| Layer | Detail |
|---|---|
| Extension API | Chrome Manifest V3 |
| Dictionary data | [Free Dictionary API](https://dictionaryapi.dev/) |
| Storage | `chrome.storage.local` |
| Fonts | Playfair Display + DM Sans (Google Fonts) |
| No frameworks | Vanilla JS, HTML, CSS |

---

## Privacy

WordWise does not collect, store, or transmit any personal data. See the full [Privacy Policy](PRIVACY.md).

---

## License

MIT License — free to use, modify, and distribute.
