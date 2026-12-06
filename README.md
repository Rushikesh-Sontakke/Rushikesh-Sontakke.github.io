# Rushikesh Sontakke: personal website

**Live:** https://rushikesh-sontakke.github.io/innora-ai-card/

My personal website and digital business card, made for the Innora AI seed project. It covers my projects, experience, skills and my Innora AI 命盤 (destiny chart) result: 玄鐵機匠. It is bilingual (Traditional Chinese and English).

## What's on it

- A business card that flips: contact details on the front, and on the back a QR code that opens this site
- All 10 of my own public GitHub repositories, with a diagram of each featured project's system
- Experience, education and skills
- The Innora AI 命盤 radar chart and what it suggests
- Share link, QR code, and a "save contact" button that downloads a vCard

## Editing

All text lives in [`data.js`](data.js), with a `zh` and an `en` version of each string. The other files only handle layout and behaviour:

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and link-preview tags |
| `styles.css` | Design |
| `app.js` | Renders the content, card flip, language switch, share, QR, vCard |
| `og.png` | Image shown when the link is shared |

It is plain HTML, CSS and JavaScript with no build step. To preview it locally:

```
python -m http.server 8000
```

Then open http://localhost:8000.
