# NXT-Cafe-_-Food-App
# 🍽️ Restaurant App

A responsive and interactive restaurant menu application built using React.js. Users can explore food categories, browse dishes, customize their selections, and manage their cart quantities.

## 📌 Project Overview

The Restaurant App fetches restaurant menu details from an API and dynamically displays food categories and their respective dishes.

The application provides a user-friendly interface for browsing restaurant menus on both desktop and mobile devices.

## ✨ Features

- **Dynamic Menu Categories:** Fetches menu categories directly from the API.
- **Category Navigation:** Switch between different food categories using horizontally scrollable tabs.
- **Dish Details:** Displays dish name, price, description, calories, and food images.
- **Quantity Management:** Increase or decrease the quantity of individual dishes.
- **Cart Management:** Automatically updates the cart count based on selected dish quantities.
- **Customizations:** Displays "Customizations available" for dishes that have add-ons.
- **Availability Status:** Displays whether a dish is available or unavailable.
- **Responsive Design:** Optimized for desktop and mobile devices.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- React Hooks (`useState`, `useEffect`)
- REST API
- Fetch API

## 🌐 API Integration

**API Endpoint:**

https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details

**HTTP Method:** GET

The API provides:
- Restaurant details
- Menu categories
- Category-wise dishes
- Dish prices and descriptions
- Dish images and calories
- Dish availability
- Customization/add-on details

## 📂 Project Structure

```text
restaurant-app/
│
├── public/
│   └── index.html
│
├── src/
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Code editor (VS Code recommended)

### Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd restaurant-app
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open the application in your browser:

```text
http://localhost:3000
```

## 📱 Responsive Interface

The application supports:
- Desktop screens
- Tablets
- Mobile devices

## 📤 Submission

**CCBP Submission Command:**

```bash
ccbp submit RJSCPAAIBV
```

**GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL

**Live Website:** YOUR_DEPLOYED_WE
