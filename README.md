
## 🏗️ Project Architecture

```
food-delivery-frontend/
│
├── public/                    # Static assets
│
├── src/
│   ├── assets/                # Images, icons, food data
│   │
│   ├── components/            # Reusable UI components
│   │   ├── Navbar/
│   │   ├── Header/
│   │   ├── ExploreMenu/
│   │   ├── FoodDisplay/
│   │   ├── FoodItem/
│   │   ├── Footer/
│   │   ├── LoginPopup/
│   │   └── AppDownload/
│   │
│   ├── context/               # Global state (Context API)
│   │   └── StoreContext.jsx
│   │
│   ├── pages/                 # Application pages
│   │   ├── Home/
│   │   ├── About/
│   │   └── Cart/
│   │
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
│
├── package.json
├── vite.config.js
└── README.md
```
## 🧩 Architecture Overview

- **React** is used for building the user interface.
- **React Router** manages navigation between pages.
- **Context API** manages global cart state.
- **Reusable Components** keep the UI modular and maintainable.
- **Assets Folder** stores images, icons, and static data.
- **Vite** provides fast development and optimized production builds.