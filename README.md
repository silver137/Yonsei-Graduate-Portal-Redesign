# Yonsei Graduate Portal Redesign

Unofficial user-facing concept redesign of the **Yonsei University graduate student portal**, built with HTML, CSS, and vanilla JavaScript. Created by a recently accepted graduate student struggling with the readability and navigation of the original portal.

I wanted to use this as a bit of a portfolio project to demonstrate my understanding of basic code, as well as GitHub and VS Code as platforms. I also wanted to demonstrate my understanding of user needs. I want to pursue technical writing for electrical engineering, which means I need to understand the input and output, as well as who is impacted and how. I can recognise problems with current solutions and build from there.

There's still a lot I don't know, and I know I have a lot of areas to improve on, but I wanted to try coding on my own to put what I've learned to use and see what I can do.

*This project is unofficial and is not affiliated with or endorsed by Yonsei University in any capacity.* 

---

## Features

**Mobile-First Layout**
- **Mobile (default):** Single-column stacked layout
- **Tablet (765px+):** Single-row header with a 2-column workspace split (submenu panel + detail panel).
- **Desktop (1020px+):** Full 3-column (sidebar + submenu panel + detail panel); it's at 100vh, and there are independently scrollable panes so nothing gets cut off.
- **Academic Administration Navigation**
  - Horizontal tab bar:
    - *Entrance into School*
    - *Registration*
    - *Scholarship*
    - *International Student Exchange*
    - *Dormitory*
    - *Dormitory (Sinchon)*
  - Clicking a submenu item highlights it in Yonsei gold and updates the workspace detail card with a prototype view. I didn't expand into creating every single site page. Partially because they don't load for me right now anyway, so there isn't much for me to work from.
    
**Menu vs. My Menu (Starred Shortcuts)**
- Every submenu item automatically receives a clickable star button
- Switching to **My Menu** activates "body.my-menu-mode", which uses CSS to hide unstarred items and then consolidates all starred shortcuts across every tab into one list, which is filtered in the order of the submenu.

**Dismissible Notices**
- Maintenance and announcement banners in the detail panel can be dismissed individually with the "✕" button.

**Live Session Timer**
- Counts down from 59:59 in the top header; it no longer restarts at every click like on the actual website.
- Triggers a confirmation prompt at 10:00 remaining so that the user has an option to extend their session.

**Typography**
- Uses **Merriweather** for headings/titles and **Work Sans** for the body/user interface. **Noto Sans KR** serves as a fallback for Korean text.

---

## Project Structure

```text
yonsei-graduate-portal-redesign/
├── assets/
│   └── images/
│       └── yonsei-logo.png
├── index.html
├── styles.css
├── script.js
└── README.md
```
---

## Workings
- **HTML**: semantic layout, ARIA labels for accessibility
- **CSS**: custom properties to match appearance to the original site, Flexbox, CSS Grid, mobile-first media queries
- **JavaScript**: DOM manipulation, event listeners, setInterval countdown for the timer
- **Google Fonts**: Merriweather, Work Sans, Noto Sans KR

## Getting Started
- No build tools or dependencies are required. If you want to work on this, just clone or download this repository and improve it however you see fit.
- Open index.html directly in your browser (or run it with a local server; I use VS Code Live Server).
- Please remember that this is meant to serve Yonsei University and it exists for the purpose of improving the graduate student user experience. If you do contribute, please do your best to stick to the brand and tone as much as possible so that the project remains true to its purpose.

---

## Notes & Known Limitations
This is a simple user interface prototype. I am using placeholder user data and static menu links. The search bar, Add Group/Delete Group buttons, and Log out button are currently just placeholders. I couldn't figure out how to remove the subheading bar cleanly when using "my menu", so that's a potential thing to work on.
