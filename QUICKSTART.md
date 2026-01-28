# Tempo Quick Start Guide

Get up and running with Tempo in minutes!

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd tempo

# Install dependencies
npm install
```

## Running the App

### Option 1: Using Expo Go (Recommended for Quick Testing)

1. Install Expo Go on your mobile device:
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code with your device:
   - iOS: Use Camera app
   - Android: Use Expo Go app

### Option 2: Using Simulators/Emulators

**iOS (macOS only):**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## First Steps

### 1. Create Your First Reminder

- Tap the **+** button at the bottom right
- Enter a title and optional description
- Set a date and time
- Tap **Create Reminder**

### 2. Set Up a Recurring Reminder

- Tap the **+** button
- Enter reminder details
- Toggle **Recurring** ON
- Choose frequency (daily, weekly, monthly, yearly)
- Set interval (every 1, 2, 3... days/weeks/etc)
- Tap **Create Reminder**

### 3. Organize with Categories

- When creating a reminder, scroll down to **Category**
- Choose from: Work, Personal, Shopping, Health, or Other
- Reminders will be color-coded by category

### 4. Enable Notifications

- Go to **Settings** tab
- Tap **Test Notification**
- Allow notification permissions when prompted
- Test notification will appear in 5 seconds

### 5. Snooze a Reminder

**iOS (when notification appears):**
- Swipe or long-press the notification
- Tap "Snooze 5m" or "Snooze 15m"

**Android:**
- Tap the notification to open the app
- Long-press the reminder card
- Select snooze duration

### 6. Complete a Reminder

- Tap the checkbox on any reminder card
- The reminder will be marked complete
- View completed reminders using the filter buttons

## Features Overview

### Filter Views
- **All**: See all reminders (active + completed)
- **Active**: Only incomplete reminders
- **Completed**: Only finished reminders

### Quick Actions
- ✓ Mark complete
- 🔄 Snooze (from notifications or app)
- ✏️ Edit reminder details
- 🗑️ Delete reminder

### Recurring Patterns
- **Daily**: Every N days
- **Weekly**: Every N weeks (future: specific days)
- **Monthly**: Every N months
- **Yearly**: Every N years

### Categories
- 🔵 Work
- 🟢 Personal
- 🟠 Shopping
- 🔴 Health
- 🟣 Other

## Tips & Tricks

1. **Overdue Alerts**: Active reminders past their due date show in red
2. **Time Display**: See relative time (in 2h, tomorrow, etc.) on each card
3. **Pull to Refresh**: Swipe down on the home screen to refresh
4. **Stats**: View active/completed counts at the top of the screen
5. **Persistent Storage**: All data is saved locally and persists between app restarts

## Troubleshooting

### Notifications Not Working

1. Check app permissions:
   - iOS: Settings → Tempo → Notifications → Allow
   - Android: Settings → Apps → Tempo → Notifications → Allow

2. Test notifications in Settings tab

3. Ensure device is not in Do Not Disturb mode

### App Won't Start

1. Clear and reinstall dependencies:
   ```bash
   npm run clean
   ```

2. Clear Expo cache:
   ```bash
   npm start -- --clear
   ```

3. Restart the development server

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Explore the codebase to customize features

## Support

Having issues? Open an issue on GitHub with:
- Device and OS version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

---

Happy organizing with Tempo! 📝✨
