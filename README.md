# Pradeep Kumar | Portfolio

My personal portfolio, designed like a Windows 95 desktop that runs in the browser.
Visitors open icons, move windows around and use a working terminal to learn about me and my work.

## What the website shows

| Window | What is inside |
| --- | --- |
| About Me | Who I am, my education and the role I am looking for |
| Projects | My projects, the technologies behind them and links to code |
| Skills | Programming languages, web technologies and core concepts |
| Internships | My internship experience |
| Resume | A plain-text resume and a PDF download |
| Contact | A form that prepares an email to me in Gmail or a mail app |
| Terminal | A DOS-style command line; type `help` to start |

There is also a boot screen, a Start menu, a Recycle Bin and balloons to pop.

## Features

- Windows that can be dragged, resized, minimized and maximized
- Full-screen windows and single-tap icons on phones
- Pixel-art icons drawn in code as SVG
- No backend: the site is fully static

## Built with

- **React 19** and **TypeScript** for the interface
- **Vite** for development and builds
- **CSS** written by hand for the Windows 95 look
- **VT323** and **IBM Plex Mono** fonts

## Run it locally

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To create a production build in `dist`, run `npm run build`.

## Where things are

- `src/os/data.ts`: all the content (profile, projects, skills, internships, resume text)
- `src/os/`: the desktop, taskbar, windows and boot screen
- `src/apps/`: the contents of each window
- `public/`: resume PDF, photo, fonts and icons

## Contact

- GitHub: [praddy0506](https://github.com/praddy0506)
- LinkedIn: [m-pradeepkumar1](https://www.linkedin.com/in/m-pradeepkumar1)
