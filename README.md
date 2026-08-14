# ELOWVÉ — Linen Fashion E-Commerce Website

A responsive fashion e-commerce website developed for **ELOWVÉ**, a linen clothing brand rooted in Pali, Marwar.

The website focuses on a clean, editorial visual style with responsive layouts, smooth interactions, product browsing, and a mobile-first shopping experience.

## Features

* Responsive homepage designed for desktop and mobile
* Product collections for women and men
* Product detail pages with image galleries
* Product size selection
* WhatsApp-based product enquiry
* Product links included in enquiry messages for client reference
* Curated Looks / Lookbook experience
* Scroll-based section transitions and animations
* Mobile-friendly horizontal product swiping
* Responsive navigation and menu overlay
* About, Contact, and Lookbook pages
* Editorial typography and styling inspired by the brand's visual identity

## Tech Stack

* **React**
* **Vite**
* **Tailwind CSS**
* **React Router**
* **Framer Motion**
* **JavaScript (ES6+)**
* **HTML5**
* **CSS3**

## Project Structure

```text
ELOWVÉ/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── layouts/
│   └── pages/
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Running Locally

Clone the repository and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will then be available at the local development URL provided by Vite.

## Environment Variables

The project uses an environment variable for the WhatsApp contact number so that private client contact information is not committed to the repository.

Create a `.env` file in the project root:

```env
VITE_WHATSAPP_NUMBER=your_whatsapp_number
```

The `.env` file is excluded from Git through `.gitignore`.

## Design Approach

The website combines minimal editorial design with subtle motion and responsive interactions. The homepage uses layered sections, sticky scrolling, image-led storytelling, product swiping, and restrained typography to create a premium fashion-oriented browsing experience.

Particular attention was given to the **mobile experience**, ensuring that content, navigation, product cards, and calls to action remain accessible across smaller screens.

## License

This project was developed for ELOWVÉ. The source code is provided for portfolio and demonstration purposes.
