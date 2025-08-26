# 🗄️ ThreeStorage

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-View_App-blue?style=for-the-badge)](https://kesharwani-yash.github.io/ThreeStorage/)
[![GitHub Pages](https://img.shields.io/badge/Deployed%20on-GitHub%20Pages-green?style=for-the-badge&logo=github)](https://kesharwani-yash.github.io/ThreeStorage/)

> An interactive web application that teaches developers the differences between localStorage, sessionStorage, and cookies through hands-on examples.

![ThreeStorage Preview](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=ThreeStorage+Interactive+Learning+Platform)

## 🎯 Table of Contents

- [Why ThreeStorage?](#-why-threestorage)
- [Features](#-features) 
- [Live Demo](#-live-demo)
- [What You'll Learn](#-what-youll-learn)
- [Technologies Used](#️-technologies-used)
- [Getting Started](#-getting-started)
- [Usage Examples](#-usage-examples)
- [Browser Compatibility](#-browser-compatibility)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)

## ✨ Why ThreeStorage?

Many developers struggle with understanding when and how to use different web storage mechanisms. ThreeStorage solves this by providing:

- **🎨 Visual Learning**: Beautiful glassmorphism UI that makes learning engaging
- **🤝 Hands-on Practice**: Real-time examples of each storage type in action  
- **⚡ Interactive Demos**: Click, save, reload, and see the differences yourself
- **📱 Mobile-First**: Learn anywhere, on any device
- **🎓 Educational**: Perfect for bootcamps, interviews, and skill building

## 🌟 Features

### Core Functionality
- 📝 **Smart Notes**: Save notes to localStorage (persistent across sessions)
- 💾 **Draft Auto-Save**: Real-time saving to sessionStorage (tab-specific)
- 🍪 **Cookie Preferences**: Theme and consent management with cookies
- 🔄 **Interactive Comparisons**: Side-by-side storage behavior demonstrations

### User Experience  
- 🎨 **Beautiful UI**: Modern glassmorphism design with smooth animations
- 📱 **Fully Responsive**: Perfect experience on desktop, tablet, and mobile
- 🌙 **Dark/Light Mode**: Theme persistence using cookies
- ⚡ **Real-time Updates**: See changes instantly as you interact
- 💡 **Educational Modals**: In-depth explanations for each storage type

### Developer Features
- 🔍 **Storage Inspector**: View current storage contents
- 🧹 **Clear Functions**: Reset individual or all storage types  
- 📊 **Storage Limits**: Visual indicators of storage capacity
- 🛠️ **Developer Console**: Helpful logging and debugging

## 🚀 Live Demo

**[Try ThreeStorage Live →](https://kesharwani-yash.github.io/ThreeStorage/)**

## 📚 What You'll Learn

### 🗄️ localStorage
- **Purpose**: Persistent storage across browser sessions
- **Perfect for**: User preferences, settings, long-term data
- **Capacity**: ~5-10MB storage capacity
- **Lifetime**: Until manually cleared or browser data deleted

### 📋 sessionStorage  
- **Purpose**: Tab-specific temporary storage
- **Perfect for**: Draft content, temporary data, form progress
- **Capacity**: ~5MB storage capacity per tab
- **Lifetime**: Until tab is closed

### 🍪 Cookies
- **Purpose**: Small data sent with HTTP requests
- **Perfect for**: Authentication tokens, user preferences, tracking
- **Capacity**: ~4KB per cookie, ~50 cookies per domain
- **Lifetime**: Configurable expiration dates

## 🛠️ Technologies Used

### Frontend
- ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) **HTML5** - Semantic structure
- ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) **CSS3** - Glassmorphism effects & animations  
- ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) **Vanilla JavaScript** - Core functionality
- ![Web APIs](https://img.shields.io/badge/Web_APIs-4285F4?style=flat-square&logo=google-chrome&logoColor=white) **Web Storage APIs** - localStorage, sessionStorage, Cookies

### Development & Deployment
- ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) **Git** - Version control
- ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) **GitHub** - Repository hosting
- ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=github&logoColor=white) **GitHub Pages** - Static site hosting

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Basic understanding of HTML, CSS, and JavaScript (optional)

### Local Development
1. **Clone the repository**
git clone https://github.com/kesharwani-yash/ThreeStorage.git
cd ThreeStorage

2. **Open in browser**
Simply open index.html in your browser
open index.html

Or use a local server
python -m http.server 8000

3. **Start learning!**
- Open your browser's developer tools
- Interact with the storage examples
- Watch the console logs for educational insights

## 💡 Usage Examples

### Save a Note (localStorage)
// Data persists across browser sessions
localStorage.setItem('userNote', 'My important note');
console.log(localStorage.getItem('userNote'));

### Auto-save Draft (sessionStorage)  
// Data persists only for current tab session
sessionStorage.setItem('draftContent', 'Work in progress...');
console.log(sessionStorage.getItem('draftContent'));


### Set User Preference (Cookies)
// Data sent with HTTP requests, has expiration
document.cookie = "theme=dark; expires=Fri, 31 Dec 2024 23:59:59 GMT; path=/";


## 🌐 Browser Compatibility

| Browser | localStorage | sessionStorage | Cookies |
|---------|-------------|----------------|---------|
| Chrome  | ✅ 4+       | ✅ 5+          | ✅ All  |
| Firefox | ✅ 3.5+     | ✅ 2+          | ✅ All  |
| Safari  | ✅ 4+       | ✅ 4+          | ✅ All  |
| Edge    | ✅ 12+      | ✅ 12+         | ✅ All  |

## 🎓 Perfect For

- 👨‍💻 **Junior developers** learning web storage fundamentals
- 🎒 **Bootcamp students** studying frontend development  
- 📚 **Self-taught developers** wanting hands-on storage practice
- 💼 **Interview preparation** for frontend developer positions
- 🏫 **Educators** teaching web development concepts
- 🔄 **Experienced developers** wanting a quick storage reference

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help improve ThreeStorage:

### Ideas for Improvements
- 📊 Additional storage comparison charts
- 🎮 More interactive demonstrations  
- ♿ Accessibility enhancements
- 🌍 Internationalization support
- 📱 Progressive Web App features
- 🧪 Storage performance benchmarks

### How to Contribute
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)  
5. Open a Pull Request

### Code of Conduct
Please read our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### MIT License Summary
✅ Commercial use  
✅ Modification  
✅ Distribution  
✅ Private use  
❌ Liability  
❌ Warranty  

## 🙏 Acknowledgments

### Inspiration & Resources
- [MDN Web Docs](https://developer.mozilla.org/) - Comprehensive web storage documentation
- [Web.dev](https://web.dev/) - Modern web development best practices  
- [CSS-Tricks](https://css-tricks.com/) - Glassmorphism design inspiration
- [GitHub Pages](https://pages.github.com/) - Free static site hosting

### Special Thanks
- 🌟 **Open source community** for continuous inspiration
- 📚 **Web development educators** who make learning accessible
- 🛠️ **Browser vendors** for implementing storage standards
- 👥 **Beta testers** who provided valuable feedback

---

<div align="center">

**⭐ If ThreeStorage helped you understand web storage, please give it a star!**

[![GitHub stars](https://img.shields.io/github/stars/kesharwani-yash/ThreeStorage?style=social)](https://github.com/kesharwani-yash/ThreeStorage/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/kesharwani-yash/ThreeStorage?style=social)](https://github.com/kesharwani-yash/ThreeStorage/network)

*Built with ❤️ for the developer community*

[🔝 Back to top](#️-threestorage)

</div>
