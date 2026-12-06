# Ahmed Mohammed · Portfolio

**Live site:** https://akb40140.github.io

Personal site for internships in IT support, networking, security and data, and for my transfer applications to UC Berkeley Data Science and other UCs.

![Share preview](og-image.png)

## What's on it

- **About and academic journey:** Berkeley City College (Fall 2025 to now), transfer goal, key courses
- **Projects:** netwatch, Network Guardian, my home lab, and the Golden Boot Academy website
- **Home security lab:** a network diagram of what runs today and what's planned, plus a 5-phase roadmap
- **Beyond the classroom:** work experience (Lab Technician at OpenAI via Apex Systems) and supervisor quotes
- **Resume:** [Ahmed-Mohammed-Resume.pdf](Ahmed-Mohammed-Resume.pdf)

## How it's built

Plain HTML, CSS and a little vanilla JavaScript. No frameworks, no build step, hosted on GitHub Pages.

- Dark-first "Night Lab" theme with a light mode that follows your system setting
- Every color, glow, shadow, radius and spacing value is a CSS variable at the top of `style.css`
- Respects `prefers-reduced-motion`: the hero animation, typing effect and fade-ins switch off
- Print stylesheet: printing or saving as PDF gives a clean black-on-white version
- Accessible: skip link, visible focus states, 44px tap targets, WCAG AA text contrast

```
index.html      page content
style.css       theme and layout (tokens at the top)
script.js       mobile menu, active-section highlight, scroll fade-in, hover glow, hero network
fonts/          Inter and JetBrains Mono (self-hosted, SIL Open Font License)
photo.jpg       profile photo
og-image.png    link preview image for LinkedIn and other sites
```

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Add `?draft` to the URL to see the content placeholders that are hidden on the live site.

## Contact

- Email: akbmod40@gmail.com
- LinkedIn: https://www.linkedin.com/in/ahmed-mohammed-69373a332
- GitHub: https://github.com/Akb40140
