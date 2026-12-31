# Tekken Dojo 3D — Angular 19 WebGL Portal

Browser-playable 3D fighting game built with **Blender**, **Unity 6 (WebGL)**, and **Angular 19 + Tailwind CSS** (structured after `ui-wd-pho`).

## Local Development
```bash
npm install
npm start
```
Open `http://localhost:4200` and click inside the arena to play!

## Production Build
```bash
npm run build
```
Output is generated in `dist/tekken-dojo-web/browser/`.

## Ship to the Web (Pick Any)
- **Vercel (fastest, free)**:
  ```bash
  npx vercel --prod
  ```
- **Netlify (free)**: Drag & drop `dist/tekken-dojo-web/browser/` onto [app.netlify.com/drop](https://app.netlify.com/drop) (`_redirects` is already included).
- **Docker / Nginx** (matches `ui-wd-pho`):
  ```bash
  npm run build
  docker build -t tekken-dojo-web .
  docker run -p 8080:80 tekken-dojo-web
  ```
