# 🎨 WebCraft - Visual Web Design SaaS

A modern, lightweight SaaS application for creating beautiful websites visually. Built with vanilla JavaScript, no framework dependencies.

![WebCraft Demo](https://via.placeholder.com/800x400/667eea/ffffff?text=WebCraft+SaaS)

## ✨ Features

- 🎯 **Drag & Drop Interface** - Intuitive visual editor
- 🎨 **Pre-built Components** - Headers, heroes, cards, forms, and more
- 📱 **Responsive Design** - Mobile-first approach
- 🎭 **Live Preview** - See changes in real-time
- 💾 **Export Code** - Download clean HTML/CSS
- 🌈 **Theme Customization** - Colors, fonts, and spacing
- 📦 **Component Library** - Reusable design blocks
- ⚡ **Fast & Lightweight** - No heavy frameworks

## 🚀 Quick Start

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/webcraft-saas.git
cd webcraft-saas
```

2. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```

3. Navigate to `http://localhost:8000`

### Deployment

Deploy to any static hosting service:

- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Enable in repository settings
- **Cloudflare Pages**: Connect and deploy

## 📁 Project Structure

```
webcraft-saas/
├── index.html              # Main application
├── css/
│   ├── styles.css         # Main stylesheet
│   └── components.css     # Component styles
├── js/
│   ├── app.js            # Core application logic
│   ├── editor.js         # Visual editor functionality
│   ├── components.js     # Component library
│   └── export.js         # Code export functionality
├── assets/
│   ├── images/           # UI images and icons
│   └── templates/        # Pre-built templates
├── README.md             # This file
└── LICENSE               # MIT License
```

## 🎯 Usage

### Creating a New Design

1. Click "New Project" on the dashboard
2. Choose a template or start from scratch
3. Drag components from the sidebar
4. Customize colors, fonts, and content
5. Preview on different screen sizes
6. Export your design as HTML/CSS

### Adding Components

```javascript
// Components are automatically registered
// Just drag from the sidebar to the canvas
```

### Customizing Themes

1. Open the theme panel (palette icon)
2. Adjust colors using the color picker
3. Modify typography settings
4. Changes apply instantly to all components

### Exporting Projects

1. Click "Export" button
2. Choose format (HTML/CSS or ZIP)
3. Download your project
4. Deploy to your hosting service

## 🛠️ Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid & Flexbox
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **LocalStorage** - Client-side data persistence
- **Canvas API** - Visual editing features

## 🎨 Component Library

- **Headers** - Navigation bars, sticky headers
- **Heroes** - Landing page headers with CTAs
- **Cards** - Content cards, pricing tables
- **Forms** - Contact forms, signup forms
- **Footers** - Multi-column footers
- **Galleries** - Image grids, carousels
- **Testimonials** - Customer reviews
- **CTAs** - Call-to-action sections

## 🔧 Configuration

Customize the application in `js/config.js`:

```javascript
const CONFIG = {
  maxProjects: 10,
  autoSave: true,
  defaultTheme: 'light',
  componentCategories: ['layout', 'content', 'forms']
};
```

## 📝 Roadmap

- [ ] Team collaboration features
- [ ] More component templates
- [ ] AI-powered design suggestions
- [ ] Integration with popular CMSs
- [ ] Custom domain support
- [ ] Version control for designs
- [ ] Advanced animations
- [ ] E-commerce components

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@Jordyggg](https://github.com/Jordyggg)
- Website: [https://jordyggg.github.io/](https://jordyggg.github.io/)

## 🙏 Acknowledgments

- Icons from [Lucide Icons](https://lucide.dev)
- Fonts from [Google Fonts](https://fonts.google.com)
- Inspiration from modern design tools

## 💬 Support

For support, email support@webcraft.com or join our Discord community.

---

Made with ❤️ by the WebCraft team
