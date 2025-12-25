# 🎄 Christmas Greeting Generator

A simple, fast, and festive web application that generates personalized Christmas greetings instantly. No AI, no login, no complexity—just quick and thoughtful holiday wishes!

## ✨ Features

- **Instant Generation**: Create personalized greetings in under 5 seconds
- **Multiple Relationships**: Choose from Friend, Family, Boss, or Teacher templates
- **Personalized Messages**: Customize greetings with recipient names
- **Copy to Clipboard**: Easily copy and share your generated greetings
- **Mobile Responsive**: Works beautifully on all devices
- **Festive Design**: Beautiful red and green Christmas theme

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (recommended)

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd wishes_christ
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Usage

1. Enter the recipient's name (optional)
2. Select the relationship type (Friend, Family, Boss, or Teacher)
3. Click "Generate Greeting"
4. Copy the greeting or generate another one!

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy
4. Your app will be live in seconds!

### Manual Build

```bash
npm run build
npm start
```

## 📝 Project Structure

```
wishes_christ/
├── app/
│   ├── page.tsx          # Main application component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/               # Static assets
└── package.json          # Dependencies
```

## 🎨 Customization

The greeting templates are stored in the `greetingTemplates` object in `app/page.tsx`. You can easily:
- Add more templates for each relationship type
- Modify existing greetings
- Add new relationship categories

## 🎯 MVP Scope

**Included:**
- ✅ Name input
- ✅ Relationship selector
- ✅ Greeting generation
- ✅ Copy functionality
- ✅ Mobile responsive design

**Out of Scope (Future Enhancements):**
- AI-powered generation
- User login/authentication
- Database storage
- Analytics tracking
- Multiple languages

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

Built with ❤️ for spreading Christmas joy and cheer!

---

**Made with Next.js, TypeScript, and Tailwind CSS** 🎄✨
