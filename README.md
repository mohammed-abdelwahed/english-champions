# English Champions | لعبة اللغة الإنجليزية

**[Play it live | جرّب اللعبة](https://mohammed-abdelwahed.github.io/english-champions/)**

An interactive English-learning game for Egyptian students from Primary 1 to Preparatory 3, made for Miss Yasmin Gomaa. Bilingual interface (English and Arabic), runs in any browser.

لعبة تعليمية تفاعلية للغة الإنجليزية من الصف الأول الابتدائي إلى الثالث الإعدادي، باسم ميس ياسمين جمعة.

<img width="720" alt="English Champions start screen" src="https://github.com/user-attachments/assets/265197fb-900c-4b35-bd05-704f185e16a7" />

## Features
- The student types a name and picks a grade; the game loads that grade's units.
- All nine grades available (Primary 1 to 6, Preparatory 1 to 3), based on first-term units of the Egyptian Ministry of Education books (2025/2026 for primary, 2026/2027 for preparatory).
- Progress is saved in the student's browser. No account, no server, no tracking.
- Static site on GitHub Pages: `index.html`, `app.js`, `app.css`.

المميزات: يكتب الطالب اسمه ويختار صفه فتعمل اللعبة بوحدات هذا الصف، وكل الصفوف التسعة متاحة، والتقدم يُحفظ في متصفح الطالب.

## Build from source

```bash
npm install
npm run build
npm run preview
```

`npm run build` bundles `src/main.tsx` to the published `app.js` with esbuild. Stack: TypeScript and React.

## Project status

Live on GitHub Pages and maintained as a static browser app. Student progress stays on the student's own device; there is no account, server, or tracking.

## License and reuse
All rights reserved by the author. Made for a specific teacher and class; please ask before reuse. Contact: https://wa.me/96871787129

Author: [Mohammed Abdelwahed](https://github.com/mohammed-abdelwahed), software developer since 2007.
