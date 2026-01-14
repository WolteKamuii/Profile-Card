# Profile Card

> A professional, interactive profile card component built with React showcasing personal information and technical skills with a modern, responsive design.

---

## Overview

Profile Card is a personal profile display application created with React. It presents a user's profile information including avatar, introduction, and a comprehensive list of technical skills with proficiency levels. Perfect for portfolios, personal websites, and professional profiles.

---

## Features

✨ **Key Features:**

- 📸 **Profile Avatar** - Displays user profile picture with stylized presentation
- 👤 **User Introduction** - Showcases personal introduction and bio
- 🛠️ **Skills Showcase** - Interactive display of technical skills with proficiency levels
- 🎨 **Color-Coded Skills** - Each skill has a custom color for visual distinction
- 📱 **Responsive Design** - Optimized for various screen sizes
- ⚡ **Fast & Lightweight** - Built with React 19+ for optimal performance
- 🎯 **Clean Architecture** - Component-based structure for maintainability

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | ^19.2.3 | UI Library |
| React DOM | ^19.2.3 | DOM Rendering |
| React Scripts | 5.0.1 | Build Tool |
| JavaScript (ES6+) | - | Logic |
| CSS3 | - | Styling |

---

## Project Structure

```
profile-card/
├── public/
│   ├── index.html           # Main HTML file
│   ├── manifest.json        # PWA manifest
│   ├── robots.txt          # SEO robots file
│   └── images/             # Static images
├── src/
│   ├── index.js            # Main React component & app logic
│   ├── styles.css          # Global styles
│   └── index.html          # Entry point
├── package.json            # Dependencies & scripts
└── README.md               # Project documentation
```

---

## Installation

### Prerequisites
- Node.js 14.0 or higher
- npm 6.0 or higher

### Setup Instructions

1. **Clone or navigate to the project:**
   ```bash
   cd profile-card
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **View in browser:**
   - Open [http://localhost:3000](http://localhost:3000)
   - Changes reload automatically in development mode

---

## Available Scripts

### Development

```bash
npm start
```
- Runs the app in development mode
- Opens [http://localhost:3000](http://localhost:3000) automatically
- Hot reload enabled - changes appear instantly
- Console displays lint errors

### Production Build

```bash
npm run build
```
- Creates optimized production build in the `build/` folder
- Minifies and bundles all assets
- Includes content hashes for caching
- Ready for deployment

### Testing

```bash
npm test
```
- Launches test runner in interactive watch mode
- Runs all test files matching `*.test.js` or `*.spec.js`
- Provides coverage reports

### Eject Configuration

```bash
npm run eject
```
⚠️ **Warning:** One-way operation - cannot be undone
- Exposes webpack, Babel, and ESLint configurations
- Provides full control over build setup
- Use only when CRA default configuration is insufficient

---

## Component Structure

### Core Components

**App Component**
- Main container component
- Manages overall layout and structure

**Avatar Component**
- Displays user profile picture
- Handles image styling and presentation

**Intro Component**
- Shows user introduction text
- Displays name and professional summary

**SkillList Component**
- Renders all technical skills
- Shows proficiency levels (Beginner, Intermediate, Advanced)
- Color-coded for visual appeal

### Skill Data

Skills are defined with the following properties:
```javascript
{
  skill: "Skill Name",
  level: "advanced|intermediate|beginner",
  color: "#HexColor"
}
```

**Current Skills:**
- HTML + CSS (Advanced) - Blue (#2662EA)
- JavaScript (Advanced) - Yellow (#EFD81D)
- Web Design (Advanced) - Light Green (#C3DCAF)
- Git and GitHub (Intermediate) - Orange (#E84F33)
- React (Advanced) - Cyan (#60DAFB)
- Svelte (Beginner) - Red (#FF3B00)

---

## Customization

### Updating Profile Information

Edit the skill data array in [src/index.js](src/index.js#L6):

```javascript
const skillData = [
  {
    skill: "Your Skill",
    level: "advanced",
    color: "#YourColor"
  }
];
```

### Styling

Modify [src/styles.css](src/styles.css) to customize:
- Card layout and spacing
- Colors and themes
- Typography and fonts
- Responsive breakpoints
- Component styling

### Adding Avatar Image

Place your image in `public/images/` and reference it in the Avatar component.

---

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy To Popular Platforms

**Netlify:**
1. Create account at [netlify.com](https://netlify.com)
2. Connect GitHub repository
3. Auto-deploys on push

**Vercel:**
1. Create account at [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Deploy with one click

**GitHub Pages:**
```bash
npm run build
# Deploy contents of build/ folder
```

---

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

---

## Performance

- Lightweight bundle size
- Optimized asset loading
- CSS minification in production
- React optimization practices

---

## Contributing

Contributions are welcome! To improve this project:

1. Fork the repository
2. Create feature branch: `git checkout -b feature/improvement`
3. Commit changes: `git commit -am 'Add improvement'`
4. Push to branch: `git push origin feature/improvement`
5. Submit Pull Request

---

## License

This project is open source and available under the MIT License.

---

## Resources

- [React Documentation](https://react.dev)
- [Create React App Docs](https://create-react-app.dev)
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## Support

For issues, questions, or suggestions:
- Create an issue in the repository
- Check existing documentation
- Review code comments

---

**Last Updated:** January 2026  
**Version:** 0.1.0

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
