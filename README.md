# CellphoneS Mobile App

A React Native mobile application built with Expo for CellphoneS e-commerce platform.

## Features

- 📱 Cross-platform mobile app (iOS & Android)
- 🛒 Product browsing and search
- 🛍️ Shopping cart functionality
- 👤 User authentication (Login/Register)
- 📦 Order management
- 🎨 Beautiful UI with NativeBase
- 🔄 State management with Redux Toolkit
- 🌐 API integration with Axios

## Tech Stack

- **Frontend**: React Native with Expo
- **UI Library**: NativeBase
- **Navigation**: React Navigation
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **TypeScript**: For type safety

## Prerequisites

- Node.js (v16 or newer)
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd cellphones_app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   # Edit .env file with your API endpoints
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components
│   ├── forms/          # Form components
│   └── products/       # Product-related components
├── screens/            # Screen components
│   ├── auth/          # Authentication screens
│   ├── home/          # Home screen
│   ├── product/       # Product screens
│   └── cart/          # Cart screens
├── navigation/         # Navigation configuration
├── store/             # Redux store and slices
├── services/          # API service functions
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
└── constants/         # App constants
```

## Key Features Implemented

### Authentication

- User login and registration
- JWT token management with secure storage
- Automatic token refresh
- User profile management

### Product Management

- Product listing with categories
- Product search functionality
- Product detail views
- Product image galleries

### Shopping Cart

- Add/remove items from cart
- Update item quantities
- Cart persistence
- Checkout process

### Navigation

- Tab-based navigation
- Stack navigation for detailed views
- Deep linking support

## API Integration

The app integrates with the CellphoneS backend API for:

- User authentication
- Product data
- Cart management
- Order processing

## Design System

The app uses NativeBase components with custom styling to match the CellphoneS brand:

- Primary color: #d70019 (CellphoneS red)
- Clean, modern UI design
- Responsive layout for different screen sizes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is proprietary software for CellphoneS.

## Support

For technical support, please contact the development team.
