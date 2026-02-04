# 🎂 Premium Birthday Experience

A cinematic, emotionally resonant birthday website built with Next.js, Framer Motion, and Tailwind CSS.

![Birthday App Preview](https://images.unsplash.com/photo-1504196606672-aef5c9cefcce?w=1200&q=80) 
*(Note: Replace this image with a screenshot of your app)*

## 🌟 Features

- **Cinematic Hero**: Fullscreen parallax with floating particles.
- **Scroll-Driven Story**: "Love Letter" section that reveals text as you scroll.
- **Memory Gallery**: Glass-morphism grid with lightbox viewing.
- **Countdown**: Neon-style timer.
- **Surprise Modal**: A hidden gift interaction.
- **Audio Player**: Background music support.

## 🚀 Getting Started

### 1. Installation

```bash
npm install
```

### 2. Add Content

- **Photos**: Place your memories in `public/images` or update urls in `components/ui/Gallery.tsx`.
- **Music**: Add a `background.mp3` file to `public/music/` for the audio player.
- **Text**: Customize the message in `components/ui/LoveLetter.tsx` and `app/page.tsx`.

### 3. Run Locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## 📦 Deployment

### GitHub Pages / Vercel (Recommended)
Push to GitHub and connect to Vercel for zero-config deployment.

### AWS EC2
1. **Launch Instance**: Ubuntu 22.04 LTS.
2. **Install Node.js & PM2**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```
3. **Clone & Build**:
   ```bash
   git clone <your-repo-url>
   cd birthday-site
   npm install
   npm run build
   ```
4. **Start**:
   ```bash
   pm2 start npm --name "birthday-app" -- start
   ```

## 🎨 Customization

- **Colors**: Edit CSS variables in `app/globals.css`.
- **Animation**: Tweaks available in `app/globals.css` (Tailwind v4 theme).
- **Date**: Update countdown target in `app/page.tsx` (`<Countdown targetDate="..." />`).

---
*Crafted with 💙*
