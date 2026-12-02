# Tasty Bites - restaurant landing page

A one-page site for a made-up restaurant in Maadi, Cairo. I built it to practise CSS layout: a photo hero, a menu set like a printed card, a gallery and a booking form.

**Live demo:** https://hassan-el-shazly.github.io/restaurant-landing/

![Screenshot: the photo hero and the navbar](screenshot.jpg)

*Screenshot note: `screenshot.jpg` shows the top of the page (hero and navbar). When the hero changes a lot, take a new screenshot of the same part and replace the file.*

Tasty Bites isn't real. The address, the menu, the prices and the review are all made up.

## What it is

- A full-screen photo hero with a navbar that turns solid after you scroll
- The menu: dish, short description and price, lined up with a dotted leader so it reads like a printed menu
- A photo gallery built with grid spans, and two photos that stack on phones
- Today's opening hours, picked from the real date
- A booking form that checks the name, an Egyptian mobile number (11 digits, starting with 01) and the number of guests. It then stops, because nothing is sent anywhere.
- Keyboard-friendly: skip link, visible focus outlines, labelled menu button, and the menu closes with Escape
- Scroll fade-in that is turned off when the device asks for reduced motion

## Tech used

- HTML5 (semantic sections, a `main` landmark, alt text on every image)
- CSS3 with variables for the colours, Grid and Flexbox
- Plain JavaScript (no framework, no build step)
- Google Fonts (Fraunces and DM Sans)

## How to run it

Nothing to install. Open `index.html` in a browser, or run a local server:

```bash
git clone https://github.com/Hassan-El-Shazly/restaurant-landing.git
cd restaurant-landing
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html` - the page and its meta tags
- `style.css` - colours, layout, responsive rules and animations
- `script.js` - navbar on scroll, mobile menu, booking form check, today's hours, scroll fade-in
- `img/` - the photos (Unsplash)
- `screenshot.jpg` - the picture at the top of this README

## Credits

Photos from [Unsplash](https://unsplash.com). Fonts: Fraunces and DM Sans, from Google Fonts.
