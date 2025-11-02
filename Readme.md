# 🔄 SwipeCircle - Collectibles Exchange Platform

<div align="center">

![SwipeCircle](https://img.shields.io/badge/SwipeCircle-Exchange%20Platform-orange?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**A modern, full-stack web application for exchanging collectibles including books, video games, retro games, vinyl records, and rare media.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Architecture](#-architecture) • [Setup](#-setup) • [Screenshots](#-screenshots)

</div>

---

## 🎯 Overview

**SwipeCircle** is a comprehensive collectibles exchange platform that revolutionizes how collectors trade rare and valuable items. Built with modern web technologies, it provides a seamless experience for users to list, discover, and exchange collectibles with a global community of enthusiasts.

### 🌟 Key Highlights

- **18+ Content Types**: Books, Video Games, Retro Games, Vinyl Records, Limited Editions, and more
- **Smart Matchmaking**: AI-powered recommendations based on user preferences and collection
- **Rarity System**: Advanced rarity classification (Common to One-of-a-Kind)
- **Authenticity Verification**: Built-in authenticity tracking and provenance history
- **Real-time Updates**: Instant notifications for exchange requests and status changes
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## ✨ Features

### 🔐 User Management
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-Based Access**: Admin and user roles with different permissions
- **Profile Management**: Customizable user profiles with bio and avatar
- **Wishlist System**: Save favorite items for future exchanges

### 📦 Product Management
- **Multi-Category Support**: Books, Video Games, Retro Games, Vinyl Records, Collectibles, Limited Editions
- **Rich Metadata**: Detailed product information specific to each content type
- **Image Upload**: Multiple image support via Cloudinary integration
- **Rarity Classification**: 6-tier rarity system (Common to One-of-a-Kind)
- **Condition Tracking**: Mint, Near Mint, Excellent, Good, Fair, Poor
- **Availability Toggle**: Activate/deactivate items for exchange

### 🔍 Discovery & Search
- **Advanced Filtering**: Filter by content type, rarity, condition, and availability
- **Search Functionality**: Full-text search across product titles and descriptions
- **Sorting Options**: Sort by date, rarity, views, and likes
- **Pagination**: Efficient browsing with paginated results
- **Product Catalog**: Beautiful grid layout with skeleton loading states

### 🤝 Exchange System
- **Exchange Requests**: Propose trades with other collectors
- **Request Management**: Accept, reject, or cancel exchange requests
- **Status Tracking**: Real-time status updates (Pending, Accepted, Rejected, Completed)
- **Message System**: Optional messages with exchange proposals
- **Exchange History**: Track all past and current exchanges

### 🎯 Smart Features
- **Matchmaking Algorithm**: Get personalized recommendations based on your collection
- **Top Exchangers**: Leaderboard of most active traders
- **Rare Products**: Curated list of ultra-rare and one-of-a-kind items
- **View Counter**: Track product popularity
- **Like System**: Save and like favorite products

### 🎨 Modern UI/UX
- **Responsive Design**: Seamless experience across all devices
- **Skeleton Loaders**: Smooth loading states for better UX
- **Toast Notifications**: Beautiful bottom-center notifications
- **Carousel**: Auto-sliding hero carousel for featured products
- **Modal System**: Clean modals for exchange proposals
- **Rarity Badges**: Visual indicators for item rarity

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library for building interactive interfaces |
| **TypeScript** | Type-safe JavaScript for better code quality |
| **Tailwind CSS** | Utility-first CSS framework for rapid UI development |
| **Redux Toolkit** | State management with Redux Persist for data persistence |
| **React Router v6** | Client-side routing and navigation |
| **Axios** | HTTP client for API requests |
| **React Hot Toast** | Beautiful toast notifications |
| **Lucide React** | Modern icon library |
| **Vite** | Fast build tool and development server |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web application framework |
| **TypeScript** | Type-safe backend development |
| **MongoDB** | NoSQL database for flexible data storage |
| **Mongoose** | ODM for MongoDB with schema validation |
| **JWT** | Secure token-based authentication |
| **Bcrypt** | Password hashing and encryption |
| **Multer** | File upload handling |
| **Cloudinary** | Cloud-based image storage and optimization |
| **CORS** | Cross-origin resource sharing |
| **Dotenv** | Environment variable management |

### Development Tools
- **ESLint** - Code linting and quality checks
- **Prettier** - Code formatting
- **Git** - Version control
- **npm** - Package management
- **Swagger** - API documentation and testing

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React + TypeScript + Tailwind CSS                   │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐     │   │
│  │  │   Pages    │  │ Components │  │   Store    │     │   │
│  │  │  - Home    │  │  - Navbar  │  │  - Redux   │     │   │
│  │  │  - Catalog │  │  - Cards   │  │  - Persist │     │   │
│  │  │  - Details │  │  - Modals  │  │            │     │   │
│  │  └────────────┘  └────────────┘  └────────────┘     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/HTTPS (Axios)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        API LAYER                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Express.js REST API                                 │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐     │   │
│  │  │   Routes   │  │Controllers │  │ Middleware │     │   │
│  │  │  - Auth    │  │  - User    │  │  - Auth    │     │   │
│  │  │  - Product │  │  - Product │  │  - Upload  │     │   │
│  │  │  - Exchange│  │  - Exchange│  │  - Error   │     │   │
│  │  └────────────┘  └────────────┘  └────────────┘     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  MongoDB (NoSQL)                                     │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐     │   │
│  │  │   Users    │  │  Products  │  │  Exchanges │     │   │
│  │  │ Collection │  │ Collection │  │ Collection │     │   │
│  │  └────────────┘  └────────────┘  └────────────┘     │   │
│  │  ┌────────────┐  ┌────────────┐                     │   │
│  │  │Authenticity│  │ Provenance │                     │   │
│  │  │ Collection │  │ Collection │                     │   │
│  │  └────────────┘  └────────────┘                     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Cloud Storage
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Cloudinary - Image Storage & Optimization           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Interaction** → User interacts with React components
2. **State Management** → Redux manages application state
3. **API Request** → Axios sends HTTP requests to backend
4. **Authentication** → JWT middleware validates user tokens
5. **Business Logic** → Controllers process requests
6. **Data Access** → Mongoose queries MongoDB
7. **Response** → Data flows back through the layers
8. **UI Update** → React components re-render with new data

### Database Schema

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: Enum ['user', 'admin'],
  bio: String,
  avatar: String,
  products: [ObjectId],
  wishlist: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

#### Products Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  images: [String],
  category: String,
  contentType: Enum,
  rarity: Enum,
  condition: Enum,
  availableForExchange: Boolean,
  metadata: Object (dynamic based on contentType),
  owner: ObjectId (ref: User),
  status: Enum,
  views: Number,
  likes: Number,
  createdAt: Date,
  updatedAt: Date
}
```

#### Exchange Requests Collection
```javascript
{
  _id: ObjectId,
  requester: ObjectId (ref: User),
  owner: ObjectId (ref: User),
  requestedProduct: ObjectId (ref: Product),
  offeredProduct: ObjectId (ref: Product),
  status: Enum ['pending', 'accepted', 'rejected', 'completed'],
  message: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Setup

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git**

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/swipecircle.git
cd swipecircle
```

#### 2. Backend Setup

Navigate to the server directory:
```bash
cd server
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `server` directory:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/swipecircle
# Or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/swipecircle

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# Client URL
CLIENT_URL=http://localhost:5173

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Seed the database with sample data:
```bash
npm run seed
```

Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:3000`

**📚 API Documentation will be available at:** `http://localhost:3000/api-docs`

#### 3. Frontend Setup

Open a new terminal and navigate to the client directory:
```bash
cd client
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:3000/api
```

Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

#### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### Default Login Credentials

After seeding the database, you can use these credentials:

**Admin Account:**
- Email: `admin@swipecircle.com`
- Password: `admin123`

**User Accounts:**
- Email: `john@example.com` / Password: `user123`
- Email: `sarah@example.com` / Password: `user123`

## 📖 API Documentation

SwipeCircle includes comprehensive API documentation powered by **Swagger/OpenAPI 3.0**.

### Accessing the Documentation

Once the backend server is running, visit:
```
http://localhost:3000/api-docs
```

### Features

- **Interactive API Testing**: Test all endpoints directly from the browser
- **Request/Response Examples**: See sample requests and responses for each endpoint
- **Schema Definitions**: Detailed data models for all entities
- **Authentication**: Built-in JWT token authentication support
- **Try It Out**: Execute API calls with custom parameters

### API Endpoints Overview

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

#### Users
- `GET /api/users/top-exchangers` - Get top exchangers leaderboard

#### Products
- `GET /api/products` - Get all products with filtering and pagination
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (Auth required)
- `PUT /api/products/:id` - Update product (Auth required)
- `DELETE /api/products/:id` - Delete product (Auth required)

#### Exchange Requests
- `GET /api/exchange-requests` - Get user's exchange requests
- `POST /api/exchange-requests` - Create exchange request
- `PUT /api/exchange-requests/:id` - Update exchange status
- `DELETE /api/exchange-requests/:id` - Cancel exchange request

### Swagger JSON

The OpenAPI specification is also available in JSON format:
```
http://localhost:3000/api-docs.json
```

## 📁 Project Structure

```
swipecircle/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store and slices
│   │   ├── lib/           # Utility functions and actions
│   │   ├── types/         # TypeScript type definitions
│   │   └── App.tsx        # Main app component
│   ├── public/            # Static assets
│   └── package.json
│
├── server/                # Backend Node.js application
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── config/        # Configuration files
│   │   ├── types/         # TypeScript types and enums
│   │   └── index.ts       # Server entry point
│   └── package.json
│
└── README.md
```

## 🎨 Screenshots

### Home Page
Beautiful hero carousel showcasing featured collectibles with auto-sliding functionality.

### Product Catalog
Advanced filtering and search with skeleton loading states for smooth UX.

### Product Details
Comprehensive product information with exchange proposal system.

### My Collection
Manage your collectibles with activate/deactivate toggle functionality.

### Exchange Requests
Track and manage all your exchange proposals in one place.

## 🔑 Key Features Explained

### Rarity System
Products are classified into 6 rarity tiers:
- **Common** - Widely available items
- **Uncommon** - Moderately rare items
- **Rare** - Hard to find items
- **Very Rare** - Extremely limited items
- **Ultra Rare** - Exceptionally scarce items
- **One of a Kind** - Unique, irreplaceable items

### Content Types
The platform supports 10+ content types:
- Books
- Video Games
- Retro Games
- Vinyl Records & Rare Media
- Collectibles
- Limited Editions
- Special Editions
- And more...

### Authenticity & Provenance
- Track item authenticity status
- Maintain complete ownership history
- Verify item legitimacy

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name**
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- React and TypeScript communities
- MongoDB and Mongoose documentation
- Tailwind CSS for the amazing utility-first framework
- All contributors and testers

---

<div align="center">

**⭐ Star this repository if you found it helpful!**



</div>

