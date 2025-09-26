# Smart Tourist Safety & Travel Assistance Platform

A comprehensive web application designed to ensure tourist safety via location tracking, geofencing, and real-time alerts. Built with Next.js, Firebase, and modern web technologies.

## Features

### Tourist Features
- **Real-time Location Tracking** - Share your location with emergency contacts
- **Emergency Panic Button** - One-tap emergency alert system
- **Geofencing Alerts** - Notifications for high-risk/restricted areas
- **AI Trip Planning** - Cost optimization and safe itinerary suggestions
- **Digital Tourist ID** - Blockchain-secured identification
- **Multi-language Support** - English + 10+ Indian regional languages

### Authority Features
- **Emergency Notifications** - Real-time alerts with tourist details and location
- **Analytics Dashboard** - Monitor tourist activity and hotspot areas

### Admin Features
- **Content Management** - Manage blog posts, FAQs, and travel guides
- **Emergency Contacts Management** - Update police/hospital contact information
- **Analytics** - Track registrations, active trips, and alert trends

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Firebase (Realtime Database, Authentication, Cloud Functions)
- **Maps**: Google Maps API
- **Authentication**: Google OAuth
- **Notifications**: SMS/Email services
- **Hosting**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project
- Google Cloud Platform account
- Google Maps API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-tourist-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory with the following variables:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   # Google Maps API
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

   # SMS/Email Services (for production)
   SMS_API_KEY=your_sms_api_key
   EMAIL_API_KEY=your_email_api_key
   ```

4. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication with Google provider
   - Create a Realtime Database
   - Set up Cloud Storage for document uploads
   - Configure Cloud Functions for AI processing

5. **Set up Google Maps API**
   - Enable Maps JavaScript API
   - Enable Places API
   - Enable Geocoding API
   - Create API key with appropriate restrictions

6. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── admin/             # Admin panel
│   └── api/               # API routes
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── auth/             # Authentication components
│   ├── maps/             # Map-related components
│   └── forms/            # Form components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── firebase.ts       # Firebase configuration
│   ├── utils.ts          # Helper functions
│   └── validations.ts    # Form validation schemas
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
└── locales/              # Internationalization files
```

## Key Features Implementation

### Authentication
- Google OAuth integration
- JWT session management
- Protected routes and middleware

### Location Tracking
- Real-time location sharing
- Geofencing with custom boundaries
- Location history and analytics

### Emergency System
- Panic button with instant alerts
- AI anomaly detection
- Multi-channel notifications (SMS, Email, In-app)

### Trip Planning
- AI-powered recommendations
- Cost optimization algorithms
- Safety-based route suggestions

### Multi-language Support
- i18next integration
- Dynamic language switching
- Regional language support

## Security Features

- HTTPS throughout the application
- OAuth2 authentication
- End-to-end encryption for sensitive data
- GDPR and Indian data protection compliance
- Secure document upload and storage

## Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Firebase Functions
Deploy Cloud Functions for AI processing and notifications:
```bash
firebase deploy --only functions
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please contact:
- Email: support@smarttourist.com
- Documentation: [Link to documentation]
- Issues: [GitHub Issues](https://github.com/your-repo/issues)

## Roadmap

- [ ] Blockchain integration for Digital IDs
- [ ] Advanced AI trip recommendations
- [ ] Offline mode support
- [ ] Mobile app development
- [ ] Integration with local tourism boards
- [ ] Real-time translation services

## Acknowledgments

- Firebase team for the excellent backend services
- Google Maps team for location services
- The open-source community for amazing libraries
- Tourism boards and safety organizations for feedback
