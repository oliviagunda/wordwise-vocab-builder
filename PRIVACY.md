# Privacy Policy – WordWise

**Effective date:** May 2025  
**Extension version:** 1.0

---

WordWise is built with a simple principle: your data is yours. This extension does not collect personal information, does not track your browsing, and does not send anything about you to any server.

---

## What data we collect

WordWise does **not** collect any personal data. Specifically, we do not collect:

- Your name, email address, or any identifying information
- Your browsing history or the pages you visit
- The text content of pages you read
- Usage analytics, crash reports, or telemetry
- Any data tied to your Google account or Chrome profile

---

## Your saved words

When you save a word, WordWise stores the word, its definition, part of speech, and synonyms using `chrome.storage.local` — Chrome's built-in local storage API.

> ✅ **Your saved word list never leaves your device.** It is not uploaded to any server, not synced to any cloud service, and not accessible by the extension developer.

You can delete any saved word at any time from the Saved tab, or remove all data by uninstalling the extension.

---

## Dictionary API requests

When you look up a word, WordWise sends a request to the [Free Dictionary API](https://dictionaryapi.dev/) (`api.dictionaryapi.dev`). This request contains only the word you searched for — nothing else.

- No cookies, user IDs, or identifiers are sent
- No page context or surrounding text is included
- The Free Dictionary API is a public, open-source service

Please refer to the Free Dictionary API's own privacy policy for details on how they handle requests.

---

## Permissions used

WordWise requests the following Chrome permissions, each used only for its stated purpose:

| Permission | Why it's needed |
|---|---|
| `activeTab` | Reads your text selection when you click the extension icon, solely to auto-fill the search field |
| `scripting` | Injects a minimal script to retrieve selected text; does not read or modify page content |
| `storage` | Saves your word list locally on your device via `chrome.storage.local` |

---

## Third-party services

WordWise uses Google Fonts (Playfair Display and DM Sans) loaded from `fonts.googleapis.com` for typography in the popup. This is a standard web font request and carries no user-identifying information beyond a standard HTTP request.

No other third-party services, analytics platforms, or advertising networks are used.

---

## Children's privacy

WordWise does not knowingly collect data from anyone, including children under the age of 13. Because no data is collected at all, the extension is safe for use by all ages.

---

## Changes to this policy

If this privacy policy changes, the updated version will be posted in this repository with a new effective date. Significant changes will also be noted in the extension's version changelog.

---

## Contact

Questions about this privacy policy? Reach out via the GitHub repository:  
[github.com/oliviagunda/wordwise-vocab-builder](https://github.com/oliviagunda/wordwise-vocab-builder)
