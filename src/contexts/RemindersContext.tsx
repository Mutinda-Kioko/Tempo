import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Reminder } from '../types';
import { StorageService } from '../services/storageService';
import { NotificationService } from '../services/notificationService';
import { SyncService } from '../services/syncService';

interface RemindersContextType {
  reminders: Reminder[];
  loading: boolean;
  addReminder: (reminder: Omit<Reminder, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateReminder: (id: string, updates: Partial<Reminder>) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
  toggleComplete: (id: string) => Promise<void>;
  snoozeReminder: (id: string, minutes: number) => Promise<void>;
  refreshReminders: () => Promise<void>;
}

const RemindersContext = createContext<RemindersContextType | undefined>(undefined);

export const RemindersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReminders = useCallback(async () => {
    try {
      setLoading(true);
      const data = await StorageService.getReminders();
      const synced = await SyncService.syncReminders(data);
      setReminders(synced);
    } catch (error) {
      console.error('Error loading reminders:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      await NotificationService.requestPermissions();
      NotificationService.setupNotificationCategories();
      await SyncService.initialize();
      await loadReminders();
    };

    initialize();
  }, [loadReminders]);

  const addReminder = async (reminder: Omit<Reminder, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newReminder: Reminder = {
      ...reminder,
      id: `reminder_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const notificationId = await NotificationService.scheduleNotification(newReminder);
    if (notificationId) {
      newReminder.notificationId = notificationId;
    }

    await StorageService.addReminder(newReminder);
    setReminders(prev => [...prev, newReminder]);
  };

  const updateReminder = async (id: string, updates: Partial<Reminder>) => {
    await StorageService.updateReminder(id, updates);
    
    setReminders(prev => 
      prev.map(r => r.id === id ? { ...r, ...updates, updatedAt: new Date() } : r)
    );

    const reminder = reminders.find(r => r.id === id);
    if (reminder && (updates.dueDate || updates.recurring || updates.snoozedUntil)) {
      const updatedReminder = { ...reminder, ...updates };
      await NotificationService.scheduleNotification(updatedReminder);
    }
  };

  const deleteReminder = async (id: string) => {
    await NotificationService.cancelNotification(id);
    await StorageService.deleteReminder(id);
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const toggleComplete = async (id: string) => {
    const reminder = reminders.find(r => r.id === id);
    if (!reminder) return;

    const completed = !reminder.completed;
    
    if (completed) {
      await NotificationService.cancelNotification(id);
      await SyncService.markCompleted(id);
    } else {
      await NotificationService.scheduleNotification({ ...reminder, completed: false });
    }

    await updateReminder(id, {
      completed,
      completedAt: completed ? new Date() : undefined,
    });
  };

  const snoozeReminder = async (id: string, minutes: number) => {
    const snoozedUntil = await NotificationService.snoozeReminder(id, minutes);
    await updateReminder(id, { snoozedUntil });
  };

  const refreshReminders = async () => {
    await loadReminders();
  };

  return (
    <RemindersContext.Provider
      value={{
        reminders,
        loading,
        addReminder,
        updateReminder,
        deleteReminder,
        toggleComplete,
        snoozeReminder,
        refreshReminders,
      }}
    >
      {children}
    </RemindersContext.Provider>
  );
};

export const useReminders = () => {
  const context = useContext(RemindersContext);
  if (!context) {
    throw new Error('useReminders must be used within RemindersProvider');
  }
  return context;
};
