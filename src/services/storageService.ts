import AsyncStorage from '@react-native-async-storage/async-storage';
import { Reminder } from '../types';

const REMINDERS_KEY = '@tempo_reminders';
const SYNC_TIMESTAMP_KEY = '@tempo_sync_timestamp';

export class StorageService {
  static async getReminders(): Promise<Reminder[]> {
    try {
      const data = await AsyncStorage.getItem(REMINDERS_KEY);
      if (!data) return [];
      
      const reminders = JSON.parse(data);
      return reminders.map((r: any) => ({
        ...r,
        dueDate: new Date(r.dueDate),
        createdAt: new Date(r.createdAt),
        updatedAt: new Date(r.updatedAt),
        completedAt: r.completedAt ? new Date(r.completedAt) : undefined,
        snoozedUntil: r.snoozedUntil ? new Date(r.snoozedUntil) : undefined,
        recurring: r.recurring ? {
          ...r.recurring,
          endDate: r.recurring.endDate ? new Date(r.recurring.endDate) : undefined,
        } : undefined,
      }));
    } catch (error) {
      console.error('Error loading reminders:', error);
      return [];
    }
  }

  static async saveReminders(reminders: Reminder[]): Promise<void> {
    try {
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
      await AsyncStorage.setItem(SYNC_TIMESTAMP_KEY, new Date().toISOString());
    } catch (error) {
      console.error('Error saving reminders:', error);
      throw error;
    }
  }

  static async addReminder(reminder: Reminder): Promise<void> {
    const reminders = await this.getReminders();
    reminders.push(reminder);
    await this.saveReminders(reminders);
  }

  static async updateReminder(id: string, updates: Partial<Reminder>): Promise<void> {
    const reminders = await this.getReminders();
    const index = reminders.findIndex(r => r.id === id);
    
    if (index !== -1) {
      reminders[index] = {
        ...reminders[index],
        ...updates,
        updatedAt: new Date(),
      };
      await this.saveReminders(reminders);
    }
  }

  static async deleteReminder(id: string): Promise<void> {
    const reminders = await this.getReminders();
    const filtered = reminders.filter(r => r.id !== id);
    await this.saveReminders(filtered);
  }

  static async getSyncTimestamp(): Promise<Date | null> {
    try {
      const timestamp = await AsyncStorage.getItem(SYNC_TIMESTAMP_KEY);
      return timestamp ? new Date(timestamp) : null;
    } catch (error) {
      return null;
    }
  }

  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(REMINDERS_KEY);
      await AsyncStorage.removeItem(SYNC_TIMESTAMP_KEY);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
}
