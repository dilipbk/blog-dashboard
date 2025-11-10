# 📝 Blog App

A simple and clean Blog Application built with a focus on core functionalities, authentication, and a smooth user experience.

## 🚀 Features

- 🏠 **Dashboard with Post List** — View all posts in dashboard.
- 🌗 **Light & Dark Mode** — Toggle between themes.
- 🔐 **User Authentication** — Register and log in using **JWT** stored in a local JSON file.
- ✍️ **Create Post** — Add new blog posts easily.
- 🔄 **Update Post** — Edit existing posts seamlessly.
- ❌ **Delete Post** — Remove posts you no longer need.

## ⚙️ Tech Stack

- **Frontend:** React / Next.js
- **Backend:** Next.js
- **Storage:** Local JSON file for user and post data
- **Authentication:** JWT-based

## ⚠️ Notes & Compromises

Due to a tight deadline, a few trade-offs were made:

- 🗃️ Used a **local JSON file** instead of a real database (for faster setup).
- 🔐 Basic JWT handling implemented without refresh tokens.
- 🧪 Limited form validation and error handling.
- 🎨 Minimal styling focus to prioritize functionality.
- 🌐 API calls are mostly managed on the **client side** instead of the server side.
- ⚡ Didn’t use **Partial Pre-rendering (PPR)** or **Incremental Static Regeneration (ISR)**, which could improve performance.
- 🧩 No dedicated **helper functions** or **utility files** were created to save development time.

## 🏁 Getting Started

```bash
# Clone the repository
git clone https://github.com/dilipbk/blog-dashboard.git

# Navigate to project folder
cd blog-dashboard

# Install dependencies
npm install

# Run the development server
npm run dev
```
