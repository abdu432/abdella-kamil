# MERN Developer Portfolio

A modern and responsive developer portfolio built with **React** and **Vite**. It presents my skills, projects, background, résumé, and contact information in a clean single-page website.

## Live Demo

Add your deployed portfolio URL here after publishing it with Vercel or Netlify:

```text
https://your-portfolio-url.vercel.app
```

## Features

- Responsive layout for desktop, tablet, and mobile
- Modern dark interface with subtle animations
- About and developer-statistics sections
- Frontend, backend, database, and development-tool skills
- Featured project cards with source-code and live-demo links
- GitHub, LinkedIn, email, and location details
- Contact section with a copy-email function
- Mobile navigation menu
- Downloadable and printable résumé template
- Accessible reduced-motion support

## Built With

- React
- Vite
- JavaScript
- CSS3
- Responsive web design
- Inline SVG icons

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) version 18 or newer and npm.

### 1. Clone the repository

```bash
git clone https://github.com/abdu/mern-portfolio.git
cd mern-portfolio
```

If the repository has a different name, replace the URL and folder name above.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed by Vite, normally `http://localhost:5173`.

### 4. Create a production build

```bash
npm run build
```

The optimized website will be generated inside the `dist` directory.

## Project Structure

```text
mern-portfolio/
├── public/
│   └── resume.html       # Printable résumé template
├── src/
│   ├── main.jsx          # Portfolio content and React components
│   └── styles.css        # Layout, theme, and responsive design
├── index.html            # Page metadata and React entry point
├── package.json
└── vite.config.js
```

## Customization

Before publishing, open `src/main.jsx` and replace the sample content with your real information:

- `Your Name` and the `YN` initials
- `hello@yourname.dev`
- `yourusername` in GitHub and LinkedIn links
- Biography and location
- Skills and experience
- Project names, descriptions, technologies, and links

Update the page title and description in `index.html`.

Edit `public/resume.html` to add your actual:

- Name and contact details
- Education
- Technical skills
- Projects
- Experience or certificates

The résumé page includes a **Save as PDF / Print** button.

## Adding a Project

Projects are stored in the `projects` array inside `src/main.jsx`:

```js
{
  index: '01',
  title: 'Project Name',
  type: 'Full-stack application',
  description: 'A short explanation of the project.',
  tags: ['React', 'Node.js', 'Express', 'MongoDB'],
  tone: 'violet',
  github: 'https://github.com/abdu/project-name',
  live: 'https://project-name.vercel.app'
}
```

Replace one of the sample projects or add another object with your real links.

## Deployment

### Vercel

1. Push this project to GitHub.
2. Sign in to [Vercel](https://vercel.com/) using GitHub.
3. Select **Add New → Project**.
4. Import the portfolio repository.
5. Keep the detected Vite settings and click **Deploy**.

### Netlify

1. Push this project to GitHub.
2. Import the repository into [Netlify](https://www.netlify.com/).
3. Use `npm run build` as the build command.
4. Use `dist` as the publish directory.
5. Deploy the website.

After deployment, add the live URL to:

- The top of this README
- Your GitHub profile
- Your résumé
- Job applications
- The GitHub repository's **About** section

## Available Scripts

```bash
npm run dev       # Start the development server
npm run build     # Create an optimized production build
npm run preview   # Preview the production build
```

## Featured MERN Project

My full-stack Job Application Tracker is available here:

```text
https://github.com/abdu/application-tracker
```

Update this URL if the repository has a different name.

## Author

**Abdu** — Junior MERN Stack Developer

- GitHub: [github.com/abdu](https://github.com/abdu)

If your GitHub username is not exactly `abdu`, update all GitHub links before publishing.
