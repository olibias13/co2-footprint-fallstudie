# CO2 Footprint Tracker
_HTML, CSS, JavaScript, Bootstrap_
>University project. All emission figures are fictional sample data. The interface is in German.

A responsive website with a table of company CO2 emissions that visitors can sort and filter.

**Challenge:**  My first version built the table with `innerHTML`, which can allow code injection (XSS). I rebuilt it so that every value is inserted as plain text with `createElement` and `textContent`.

**What I learned:** How to update a page dynamically with JavaScript, react to user input and avoid common security mistakes.

**Live Site:** https://olibias13.github.io/co2-footprint-fallstudie/ 

## Features

    - Filter by country, company or industry, one at a time or combined
    - Sort by any column with a click on the header
    - Works on desktop, tablet and phone
    - Switch between left-to-right and right-to-left layout

## How to run

Download the project and open `index.html` in your browser.