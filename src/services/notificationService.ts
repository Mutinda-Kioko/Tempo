import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { Reminder } from '../types';
import { RRule } from 'rrule';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  static async requestPermissions(): Promise<boolean> {
    if (!Device.isDevice) {
      console.log('Notifications only work on physical devices');
      return false;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Failed to get notification permissions');
      return false;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('reminders', {
        name: 'Reminders',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#3b82f6',
        sound: 'default',
      });
    }

    return true;
  }

  static async scheduleNotification(reminder: Reminder): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) return null;

      await this.cancelNotification(reminder.id);

      const trigger = this.getTrigger(reminder);
      if (!trigger) return null;

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: reminder.title,
          body: reminder.description || 'Tap to view',
          data: { 
            reminderId: reminder.id,
            type: 'reminder',
          },
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
          categoryIdentifier: 'reminder',
        },
        trigger,
      });

      return notificationId;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  }

  static getTrigger(reminder: Reminder): Notifications.NotificationTriggerInput | null {
    const now = new Date();
    const dueDate = reminder.snoozedUntil || reminder.dueDate;

    if (dueDate <= now) {
      return null;
    }

    if (reminder.recurring) {
      return this.getRecurringTrigger(reminder);
    }

    return {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: dueDate,
    };
  }

  static getRecurringTrigger(reminder: Reminder): Notifications.NotificationTriggerInput | null {
    if (!reminder.recurring) return null;

    const { frequency, interval, daysOfWeek } = reminder.recurring;

    switch (frequency) {
      case 'daily':
        return {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: reminder.dueDate.getHours(),
          minute: reminder.dueDate.getMinutes(),
        } as Notifications.DailyTriggerInput;

      case 'weekly':
        if (daysOfWeek && daysOfWeek.length > 0) {
          return {
            type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
            weekday: daysOfWeek[0] + 1,
            hour: reminder.dueDate.getHours(),
            minute: reminder.dueDate.getMinutes(),
          } as Notifications.WeeklyTriggerInput;
        }
        return null;

      default:
        return {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: reminder.dueDate,
        };
    }
  }

  static async cancelNotification(reminderId: string): Promise<void> {
    try {
      const scheduled = await Notifications.getAllScheduledNotificationsAsync();
      const notification = scheduled.find(n => n.content.data?.reminderId === reminderId);
      
      if (notification) {
        await Notifications.cancelScheduledNotificationAsync(notification.identifier);
      }
    } catch (error) {
      console.error('Error canceling notification:', error);
    }
  }

  static async snoozeReminder(reminderId: string, minutes: number): Promise<Date> {
    const snoozeUntil = new Date(Date.now() + minutes * 60 * 1000);
    
    await this.cancelNotification(reminderId);
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Snoozed Reminder',
        body: 'Your reminder is back!',
        data: { 
          reminderId,
          type: 'reminder',
        },
        sound: 'default',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: snoozeUntil,
      },
    });

    return snoozeUntil;
  }

  static async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  static setupNotificationCategories(): void {
    if (Platform.OS === 'ios') {
      Notifications.setNotificationCategoryAsync('reminder', [
        {
          identifier: 'snooze-5',
          buttonTitle: 'Snooze 5m',
          options: { opensAppToForeground: false },
        },
        {
          identifier: 'snooze-15',
          buttonTitle: 'Snooze 15m',
          options: { opensAppToForeground: false },
        },
        {
          identifier: 'complete',
          buttonTitle: 'Complete',
          options: { opensAppToForeground: false },
        },
      ]);
    }
  }
}
