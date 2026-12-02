# Tasty Bites - restaurant landing page

A one-page site for a made-up restaurant in Maadi, Cairo. I built it to practise CSS layout: a photo hero, a menu set like a printed card, a gallery and a booking form.

**Live:** https://hassan-el-shazly.github.io/restaurant-landing/

![Screenshot: the photo hero and the navbar](screenshot.jpg)

Tasty Bites isn't real. The address, the menu, the prices and the review are all made up.

## What's on the page
- A full-screen photo hero and a navbar that stays on top
- The menu: dish, short description and price, lined up with a dotted leader so it reads like a printed menu
- A photo gallery built with grid spans
- Today's opening hours, picked with `new Date().getDay()`
- A booking form that checks the name, an Egyptian mobile number and the number of guests, then stops. Nothing is sent anywhere.

## How to run it

Open `index.html` in a browser, or:

```bash
git clone https://github.com/Hassan-El-Shazly/restaurant-landing.git
cd restaurant-landing
python3 -m http.server 8000
```

## Credits
Photos from [Unsplash](https://unsplash.com). Fonts: Fraunces and DM Sans, from Google Fonts.
