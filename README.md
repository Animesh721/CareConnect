# CareConnect - Doctor Finder App

A modern, responsive React application for finding and booking appointments with healthcare professionals. Built with React, Vite, and modern CSS.

![CareConnect](https://img.shields.io/badge/React-18.0+-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.0+-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

### 🔍 Smart Search & Filtering
- **Real-time Search**: Search doctors by name, specialty, or location
- **Advanced Filters**: Filter by consultation type (Video/In-Clinic), medical specialties, and sort by fees or experience
- **Multi-select Specialties**: Choose multiple medical specialties with an intuitive dropdown

### 🌙 Dark Mode Support
- **Toggle Theme**: Switch between light and dark modes
- **Persistent Preference**: Theme preference maintained across sessions
- **Modern Design**: Beautiful gradients and glass morphism effects in both themes

### ⚡ Infinite Scroll
- **Performance Optimized**: Load doctors in chunks of 6 for better performance
- **Smooth Loading**: Automatic loading as you scroll near the bottom
- **Loading Indicators**: Visual feedback with animated spinners
- **End Detection**: Clear indication when all results have been loaded

### 📱 Responsive Design
- **Mobile First**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Glass morphism, gradients, and smooth animations
- **Accessibility**: Screen reader friendly with proper ARIA labels

### 🏥 Doctor Cards
- **Comprehensive Info**: Doctor photos, ratings, experience, fees, and clinic details
- **Consultation Types**: Clear badges for Video Consult and In-Clinic availability
- **Quick Actions**: Book appointment and view profile buttons

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bajaj
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   ```
   
   Then edit the `.env` file and replace the placeholder values with your actual configuration:
   ```env
   # API Configuration
   VITE_API_URL=https://your-actual-api-endpoint.com/doctors.json
   
   # Application Configuration
   VITE_APP_NAME=CareConnect
   VITE_DOCTORS_PER_PAGE=6
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Built With

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Modern CSS** - CSS Variables, Flexbox, Grid
- **ESLint** - Code linting

## 📂 Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Application styles with CSS variables
├── api.js           # API functions for fetching doctor data
├── main.jsx         # React DOM rendering
└── index.css        # Global styles
```

## 🎨 Design Features

- **Color Scheme**: Modern indigo/purple gradients
- **Typography**: Inter font family for clean readability
- **Animations**: Smooth transitions and hover effects
- **Glass Morphism**: Backdrop blur effects for modern look
- **Shadow System**: Consistent shadow hierarchy

## ⚙️ Configuration

### Environment Variables

This project uses environment variables to keep sensitive information secure. All environment variables are prefixed with `VITE_` to make them available in the Vite build process.

**Required Variables:**
- `VITE_API_URL` - The API endpoint for fetching doctor data
- `VITE_APP_NAME` - Application name (default: CareConnect)
- `VITE_DOCTORS_PER_PAGE` - Number of doctors to load per page (default: 6)

**Setup Process:**
1. Copy `.env.example` to `.env`
2. Replace placeholder values with your actual configuration
3. Never commit `.env` to version control (it's already in `.gitignore`)

**Example Configuration:**
```env
# API Configuration
VITE_API_URL=https://your-actual-api-endpoint.com/doctors.json

# Application Configuration  
VITE_APP_NAME=CareConnect
VITE_DOCTORS_PER_PAGE=6
```

### API Integration
The app expects doctor data in the following format:
```javascript
{
  id: "unique_id",
  name: "Doctor Name",
  photo: "image_url",
  specialities: [{ name: "Specialty" }],
  experience: "10",
  fees: "500",
  clinic: {
    name: "Clinic Name",
    address: { locality: "Location" }
  },
  video_consult: true,
  in_clinic: true
}
```

## 🔒 Security

### Environment Variables
- **Sensitive data** (API URLs, keys) are stored in `.env` files
- **`.env` files are gitignored** to prevent accidental commits
- **`.env.example`** provides a template for required variables
- **Error handling** alerts users if required environment variables are missing

### Best Practices
- Never commit `.env` files to version control
- Use different `.env` files for different environments
- Rotate API keys regularly if using authenticated endpoints

## 📱 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@careconnect.com or create an issue in the repository.

---

Made with ❤️ for better healthcare accessibility
