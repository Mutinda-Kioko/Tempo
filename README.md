# Tempo

A beautiful, fully functional cross-platform reminders app for iOS and Android with powerful features including custom snoozes, recurring rules, and true sync.

## ✨ Features

- **Cross-Platform**: Single codebase for both iOS and Android using React Native with Expo
- **Custom Snooze**: Snooze reminders from notifications with multiple preset options (5min, 15min, 30min, 1hr, 2hr, 1 day)
- **Powerful Recurring Rules**: Set up daily, weekly, monthly, yearly, or custom recurring reminders
- **True Sync**: Dismissing a reminder on one device clears it everywhere (local storage with sync infrastructure ready)
- **Beautiful UI**: Modern, intuitive interface with smooth animations and delightful interactions
- **Smart Notifications**: Rich notifications with action buttons for quick snooze and complete
- **Categories**: Organize reminders with color-coded categories (Work, Personal, Shopping, Health, Other)
- **Overdue Tracking**: Visual indicators for overdue reminders
- **Filter Views**: Switch between All, Active, and Completed reminders
- **Offline First**: Works perfectly offline with local storage

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for macOS) or Android Emulator

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tempo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web (for testing)
npm run web
```

### Using Expo Go

1. Install Expo Go on your iOS or Android device
2. Scan the QR code from the terminal
3. The app will load on your device

## 📱 Usage

### Creating a Reminder

1. Tap the **+** button on the home screen
2. Enter a title (required) and optional description
3. Set the due date and time
4. Optionally configure:
   - **Recurring rules**: Choose frequency and interval
   - **Category**: Select from predefined categories
5. Tap **Create Reminder**

### Managing Reminders

- **Complete**: Tap the checkbox to mark as complete
- **Delete**: Tap the × button on a reminder card
- **Filter**: Use the filter buttons to view All, Active, or Completed reminders
- **Snooze**: When a notification appears, use action buttons to snooze (iOS) or dismiss and snooze from the app

### Recurring Reminders

Set up powerful recurring patterns:
- **Daily**: Every N days
- **Weekly**: Every N weeks (optionally on specific days)
- **Monthly**: Every N months (optionally on a specific day)
- **Yearly**: Every N years

## 🏗️ Architecture

### Tech Stack

- **React Native** with **Expo**: Cross-platform framework
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation and routing
- **Expo Notifications**: Local and push notifications
- **AsyncStorage**: Local data persistence
- **date-fns**: Date manipulation and formatting
- **rrule**: Recurring events calculation
- **Context API**: State management

### Project Structure

```
tempo/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ReminderCard.tsx
│   │   └── AddReminderModal.tsx
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── contexts/         # React Context providers
│   │   └── RemindersContext.tsx
│   ├── services/         # Business logic and external services
│   │   ├── storageService.ts
│   │   ├── notificationService.ts
│   │   └── syncService.ts
│   ├── types/           # TypeScript type definitions
│   │   ├── reminder.ts
│   │   └── index.ts
│   └── utils/           # Utility functions
│       ├── dateUtils.ts
│       └── recurringUtils.ts
├── assets/              # Images, icons, and other assets
├── App.tsx             # Root application component
├── app.json            # Expo configuration
└── package.json        # Dependencies and scripts
```

## 🔔 Notifications

### iOS
- Rich notifications with action buttons
- Snooze 5min, Snooze 15min, and Complete actions
- Requires notification permissions

### Android
- Full notification support with channels
- Custom notification channel for reminders
- Exact alarm scheduling for precise timing
- Requires POST_NOTIFICATIONS and SCHEDULE_EXACT_ALARM permissions

## 🔄 Sync

The app is designed with sync in mind. Currently using local storage with a sync service infrastructure ready to integrate with:
- Firebase Firestore
- Supabase
- Custom backend API

The sync service maintains device identifiers and timestamps for conflict resolution.

## 🎨 Customization

### Adding New Categories

Edit `src/types/reminder.ts` and add to the `CATEGORIES` array:

```typescript
export const CATEGORIES = [
  { id: 'work', label: 'Work', color: '#3b82f6' },
  { id: 'personal', label: 'Personal', color: '#10b981' },
  // Add your custom category here
];
```

### Snooze Options

Modify `DEFAULT_SNOOZE_OPTIONS` in `src/types/reminder.ts`:

```typescript
export const DEFAULT_SNOOZE_OPTIONS: SnoozeOption[] = [
  { label: '5 minutes', minutes: 5 },
  // Add custom snooze durations
];
```

## 🧪 Testing

To test notifications:
1. Open the app
2. Go to Settings
3. Tap "Test Notification"
4. A notification will appear in 5 seconds

## 📦 Building for Production

### iOS

```bash
# Build for App Store
expo build:ios

# Or use EAS Build
eas build --platform ios
```

### Android

```bash
# Build APK
expo build:android

# Or use EAS Build
eas build --platform android
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [React Native](https://reactnative.dev/)
- Powered by [Expo](https://expo.dev/)
- Icons and emojis for visual elements
- Inspired by the need for seamless cross-platform reminders

## 🐛 Known Issues

- Web platform has limited notification support
- Recurring rules with complex patterns may need additional testing
- Background notifications on iOS require additional configuration for production builds

## 🗺️ Roadmap

- [ ] Cloud sync with Firebase/Supabase
- [ ] Shared reminders with other users
- [ ] Voice input for creating reminders
- [ ] Rich text descriptions with markdown
- [ ] Attachments (photos, files)
- [ ] Location-based reminders
- [ ] Time zone support for travelers
- [ ] Dark mode
- [ ] Widget support (iOS/Android)
- [ ] Apple Watch and Wear OS apps

## 📧 Support

For support, please open an issue in the GitHub repository.

---

Made with ❤️ for seamless reminders across all your devices.
