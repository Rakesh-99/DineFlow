# DineFlow

A restaurant management and food delivery platform built with the MERN stack. DineFlow connects customers, restaurant owners, and delivery agents, and covers the full order lifecycle from menu management to live delivery tracking.

> **Status:** under active development. Features and APIs may change.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)

## Screenshots

| Sign up | Login |
| :---: | :---: |
| <img src="client/src/assets/auth/signup.png" alt="Sign up page" width="400"> | <img src="client/src/assets/auth/login.png" alt="Login page" width="400"> |

| Restaurants near the user | User profile |
| :---: | :---: |
| <img src="client/src/assets/user/cityBasedRestaurant.png" alt="Home page with nearby restaurants" width="400"> | <img src="client/src/assets/user/profile/profile1_dark.png" alt="User profile" width="400"> |

| Restaurant listing | Menu management |
| :---: | :---: |
| <img src="client/src/assets/restaurntOwner/restaurant_listing.png" alt="Restaurant listing" width="400"> | <img src="client/src/assets/restaurntOwner/createOrUpdateMneu.png" alt="Menu management" width="400"> |

## Features

**Customers**

- Sign up and log in with email/password, Google, or GitHub, with email OTP verification. *(Completed)* ✅
- Discover restaurants near the current location. *(Completed)* ✅
- Browse menus, add items to a cart, and place orders. *(In Progress)* 🚧
- Pay online with Razorpay. *(Pending)* ⏳ 
- Track order status and delivery in real time. *(Pending)* ⏳
- View order history and manage the profile. *(Partially Completed)* ✅

**Restaurant owners**

- Create and manage restaurants, details, and images. *(Completed)* ✅ 
- Create, update, and delete menu items. *(Completed)* ✅
- Accept or reject incoming orders and update their status. *(Pending)* ⏳ 

**Delivery agents**

- Accept or reject delivery requests. *(Pending)* ⏳  
- View and manage assigned deliveries, and update delivery status. *(Pending)* ⏳ 

Orders move through these stages:

```text
Received -> Accepted -> Preparing -> Ready for pickup -> Out for delivery -> Delivered
```

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Redux Toolkit, React Router, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express, MongoDB |
| Auth | JWT (cookie-based), bcrypt, Firebase Authentication, Google and GitHub OAuth |
| Payments | Razorpay |
| Media | Cloudinary |
| Location | Browser Geolocation API |

## Project Structure

```text
dineflow/
├── client/   # React frontend
└── server/   # Express API
```

The backend follows an MVC layout with centralized error handling, authentication and authorization middleware, and role-based access control. The frontend uses a feature-based folder structure, protected routes, and route-level code splitting.

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB instance (local or Atlas)
- Cloudinary, Razorpay, and Firebase accounts

### Installation

```bash
git clone https://github.com/Rakesh-99/dineflow.git
cd dineflow
```

Create the `.env` files described below, then start each app in its own terminal.

```bash
# Backend
cd server
npm install
npm run dev
```

```bash
# Frontend
cd client
npm install
npm run dev
```

### Environment variables

`server/.env`

```env
PORT=
NODE_ENV=
DB_URI=

USER_APP_USER=
USER_APP_PASSWORD=

JWT_TOKEN=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_URL=

RAZORPAY_KEY_ID=
RAZORPAY_SECRET=
```

`client/.env`

```env
VITE_BACKEND_AUTH_API_URL=
VITE_BACKEND_USER_API_URL=
VITE_BACKEND_SHOP_API_URL=
VITE_BACKEND_ITEM_API_URL=
VITE_BACKEND_CATEGORY_API_URL=
VITE_LOCATION_API_KEY=
VITE_FIREBASE_API_KEY=
```

## Contributions

This project is public for reference and is not accepting external contributions or pull requests.

## License

Released under the [MIT License](LICENSE).

## Author

Rakesh Kumar Parida ([@Rakesh-99](https://github.com/Rakesh-99))
