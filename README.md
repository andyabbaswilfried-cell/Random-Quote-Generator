# Daily Motivation

A simple random quote generator built with HTML, CSS, and JavaScript. A quote and its author are displayed when the page loads, and a button lets you show another randomly selected quote.

## Features

- Displays a random quote and author on page load
- Generates a new quote when the **Get a Quote** button is selected
- Includes a collection of quotes from philosophers and historical figures
- Responsive, browser-based interface with no dependencies

## Technologies

- HTML5
- CSS3
- JavaScript

## Getting Started

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/andyabbaswilfried-cell/Random-Quote-Generator.git
   ```

2. Open `index..html` in a web browser.

No build step or package installation is required.

### Local server option

From the project directory, start a server with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/index..html`.

## Project Structure

- `index..html` - Page structure and quote interface
- `style.css` - Layout and visual styling
- `script.js` - Quote data and random quote behavior
- `favicon.svg` - Browser tab icon

## Possible Improvements

- Prevent the same quote from appearing twice in a row
- Add keyboard and screen-reader-friendly interactions
- Improve mobile styling
- Separate the quote data into a JSON file or API