# Restaurant Booking Platform

A modern, responsive web application built with Next.js for restaurant reservations and booking management. This platform provides a comprehensive solution for restaurants to manage their bookings, menus, and customer interactions.

## 🚀 Features

- **Restaurant Search & Discovery**: Advanced search functionality with area-based filtering
- **Booking Management**: Complete reservation system with multi-step booking process
- **User Authentication**: Secure login/signup with password reset functionality
- **Menu Management**: Dynamic menu display with course and drink categories
- **Payment Integration**: Support for multiple payment methods
- **Multi-language Support**: Vietnamese and English language support
- **Responsive Design**: Mobile-first approach with Bootstrap integration
- **Real-time Updates**: Live booking status updates and notifications

## 🛠️ Tech Stack

- **Frontend**: Next.js 12, React 17, Redux, Redux-Saga
- **Styling**: Bootstrap 5, SCSS, CSS Modules
- **State Management**: Redux with Redux-Saga for side effects
- **Form Handling**: Formik with Yup validation
- **HTTP Client**: Axios with interceptors
- **Maps Integration**: Google Maps React
- **Date Handling**: Moment.js with timezone support
- **Build Tool**: Next.js built-in bundler

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn package manager
- Git

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/restaurant-booking-platform.git
cd restaurant-booking-platform
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Copy the environment example file and configure your variables:

```bash
cp .env.example .env.local
```

Update the `.env.local` file with your configuration:

```env
# Application Configuration
NEXT_PUBLIC_APP_NAME=Restaurant Booking Platform
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_API_URL=http://localhost:8000/api

# Server Configuration
SERVER_API_URL=http://localhost:8000/api

# Environment
NODE_ENV=development

# Add your API keys here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
NEXT_PUBLIC_FIREBASE_CONFIG=your_firebase_config
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
restaurant-booking-platform/
├── components/          # Reusable React components
│   ├── booking/        # Booking-related components
│   ├── common/         # Shared/common components
│   ├── layouts/        # Layout components
│   └── ...
├── pages/              # Next.js pages (routing)
├── redux/              # Redux store, actions, reducers, sagas
├── styles/             # SCSS stylesheets
├── utils/              # Utility functions and helpers
├── config/             # Configuration files
├── i18n/               # Internationalization files
└── public/             # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically

## 🌐 Internationalization

The application supports multiple languages:
- English (en)
- Vietnamese (vn)

Language files are located in the `i18n/` directory. The default language is Vietnamese.

## 🎨 Styling

The project uses:
- **Bootstrap 5** for responsive grid and components
- **SCSS** for custom styling
- **CSS Modules** for component-scoped styles
- **Custom variables** defined in `styles/var.scss`

## 🔐 Authentication

The application includes:
- User registration and login
- Password reset functionality
- JWT token-based authentication
- Protected routes and middleware

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@example.com or create an issue in the repository.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- React community for excellent components and libraries
- Bootstrap team for the responsive CSS framework