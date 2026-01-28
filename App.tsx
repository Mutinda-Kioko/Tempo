import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications';
import { RemindersProvider, useReminders } from './src/contexts/RemindersContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();

function AppNavigator() {
  const { snoozeReminder, toggleComplete } = useReminders();
  const notificationListener = useRef<Notifications.Subscription | undefined>(undefined);
  const responseListener = useRef<Notifications.Subscription | undefined>(undefined);

  useEffect(() => {
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('Notification received:', notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data;
      const actionId = response.actionIdentifier;

      if (data.reminderId) {
        if (actionId === 'snooze-5') {
          snoozeReminder(data.reminderId as string, 5);
        } else if (actionId === 'snooze-15') {
          snoozeReminder(data.reminderId as string, 15);
        } else if (actionId === 'complete') {
          toggleComplete(data.reminderId as string);
        }
      }
    });

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, [snoozeReminder, toggleComplete]);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: '#9ca3af',
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: '#e5e7eb',
            paddingTop: 8,
            paddingBottom: 8,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        }}
      >
        <Tab.Screen
          name="Reminders"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <TabIcon icon="📝" color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <TabIcon icon="⚙️" color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const TabIcon: React.FC<{ icon: string; color: string }> = ({ icon, color }) => {
  const { Text } = require('react-native');
  return (
    <Text style={{ fontSize: 24, opacity: color === '#3b82f6' ? 1 : 0.6 }}>
      {icon}
    </Text>
  );
};

export default function App() {
  return (
    <RemindersProvider>
      <AppNavigator />
    </RemindersProvider>
  );
}
