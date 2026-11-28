# Tasty Bites - restaurant landing page

A one-page site for a made-up restaurant in Maadi, Cairo. I built it as a front-end practice project, mostly to learn CSS layout: a photo hero, a menu typeset like a printed card, a gallery and a booking form.

**Live demo:** https://hassan-el-shazly.github.io/restaurant-landing/

![Screenshot of the Tasty Bites landing page: full-screen photo hero and the sticky navbar](screenshot.jpg)

## The idea

Tasty Bites does not exist. The restaurant, the address, the menu, the prices and the review are all invented for this project.

The page is meant to feel like a real neighbourhood restaurant: warm photos, a serif headline, and a menu you can actually read, with the dish, the description and the price lined up.

## What problem it solves

A restaurant page has to do three things for someone who is deciding where to eat tonight:

1. Show the place - a full-screen photo and the food, before any text.
2. Show the menu - dishes, short descriptions and prices, laid out like a printed menu instead of a list of cards.
3. Take a booking - name, phone and number of guests, with a quick check that the details look right, plus today's opening hours so nobody calls a closed kitchen.

Nothing is sent anywhere: the form validates in the browser and then stops. That keeps the project honest - there is no restaurant behind it.

## Tech used

- **HTML5** - semantic sections, a real `<table>` for the opening hours, `<figure>` for the photos.
- **CSS3** - custom properties for the palette, flexbox and grid, `position: sticky`, keyframe animations, hover transitions.
- **JavaScript (about 60 lines)** - navbar state on scroll, the mobile menu, the booking check and today's hours. No libraries, no build step.
- **GitHub Pages** - hosting, straight from the `main` branch.

## How to run it

There is nothing to install and nothing to build.

```bash
git clone https://github.com/Hassan-El-Shazly/restaurant-landing.git
cd restaurant-landing
```

Then open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## How it works

- **The menu.** Each dish is a flex row: name, a dotted leader that fills the space, then the price. It looks like a printed menu and it stays aligned whatever the length of the dish name.
- **The gallery.** CSS grid with a few spans and different row heights, so the photos look placed rather than stacked.
- **Today's hours.** `new Date().getDay()` decides which row is "today" and which closing time to show, so the page is right on any day without editing it.
- **The booking check.** Name (at least two letters), an Egyptian mobile number (11 digits starting with `01`) and guests between 1 and 20. A wrong field gets the message, `aria-invalid` and the cursor, so it is obvious what to fix.
- **Accessibility.** Visible keyboard focus on the inputs, a screen-reader-only caption on the hours table, `aria-expanded` on the menu button, and `prefers-reduced-motion` turns the animations off.
- **Responsive.** One column on phones, with a menu button that keeps the bar solid while it is open.

## What I learned

- Laying out a menu with flexbox leaders instead of a table of prices.
- Building a photo gallery with grid spans, and keeping it tidy when the photos have different shapes.
- Writing form checks that help the person instead of just refusing the submit.

## Credits

- Photos from [Unsplash](https://unsplash.com), free to use under the [Unsplash License](https://unsplash.com/license).
- Fonts: Fraunces and DM Sans, from Google Fonts.

Built by [Hassan El Shazly](https://hassan-el-shazly.github.io) as a learning project.
