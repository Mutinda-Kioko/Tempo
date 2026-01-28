import { Reminder } from '../types';
import { StorageService } from './storageService';

const SYNC_KEY = '@tempo_device_id';

export class SyncService {
  private static deviceId: string | null = null;

  static async initialize(): Promise<void> {
    let id = await this.getDeviceId();
    if (!id) {
      id = this.generateDeviceId();
      await this.saveDeviceId(id);
    }
    this.deviceId = id;
  }

  private static generateDeviceId(): string {
    return `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private static async getDeviceId(): Promise<string | null> {
    try {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      return await AsyncStorage.getItem(SYNC_KEY);
    } catch {
      return null;
    }
  }

  private static async saveDeviceId(id: string): Promise<void> {
    try {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem(SYNC_KEY, id);
    } catch (error) {
      console.error('Error saving device ID:', error);
    }
  }

  static async syncReminders(localReminders: Reminder[]): Promise<Reminder[]> {
    try {
      return localReminders;
    } catch (error) {
      console.error('Sync error:', error);
      return localReminders;
    }
  }

  static async markCompleted(reminderId: string): Promise<void> {
    await StorageService.updateReminder(reminderId, {
      completed: true,
      completedAt: new Date(),
    });
  }
}
