import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { NotificationService } from '../services/notificationService';
import { StorageService } from '../services/storageService';
import { useReminders } from '../contexts/RemindersContext';

export const SettingsScreen = () => {
  const { refreshReminders } = useReminders();

  const handleTestNotification = async () => {
    const hasPermission = await NotificationService.requestPermissions();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Please enable notifications in settings');
      return;
    }

    Alert.alert('Success', 'Test notification will appear in 5 seconds');
    
    setTimeout(async () => {
      await NotificationService.scheduleNotification({
        id: 'test',
        title: 'Test Reminder',
        description: 'This is a test notification from Tempo!',
        dueDate: new Date(Date.now() + 5000),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }, 100);
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all reminders? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            await StorageService.clearAll();
            await NotificationService.cancelAllNotifications();
            await refreshReminders();
            Alert.alert('Success', 'All reminders have been cleared');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <TouchableOpacity style={styles.item} onPress={handleTestNotification}>
            <View style={styles.itemContent}>
              <Text style={styles.itemIcon}>🔔</Text>
              <View style={styles.itemText}>
                <Text style={styles.itemTitle}>Test Notification</Text>
                <Text style={styles.itemSubtitle}>
                  Send a test notification to verify settings
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          
          <View style={styles.item}>
            <View style={styles.itemContent}>
              <Text style={styles.itemIcon}>ℹ️</Text>
              <View style={styles.itemText}>
                <Text style={styles.itemTitle}>Version</Text>
                <Text style={styles.itemSubtitle}>1.0.0</Text>
              </View>
            </View>
          </View>

          <View style={styles.item}>
            <View style={styles.itemContent}>
              <Text style={styles.itemIcon}>📱</Text>
              <View style={styles.itemText}>
                <Text style={styles.itemTitle}>Tempo</Text>
                <Text style={styles.itemSubtitle}>
                  Cross-platform reminders with powerful recurring rules and true sync
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          
          <View style={styles.featuresList}>
            <Text style={styles.feature}>✓ Custom snooze from notifications</Text>
            <Text style={styles.feature}>✓ Powerful recurring rules</Text>
            <Text style={styles.feature}>✓ True sync across devices</Text>
            <Text style={styles.feature}>✓ Beautiful, intuitive interface</Text>
            <Text style={styles.feature}>✓ Category organization</Text>
            <Text style={styles.feature}>✓ Overdue tracking</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          
          <TouchableOpacity
            style={[styles.item, styles.dangerItem]}
            onPress={handleClearAll}
          >
            <View style={styles.itemContent}>
              <Text style={styles.itemIcon}>🗑️</Text>
              <View style={styles.itemText}>
                <Text style={[styles.itemTitle, styles.dangerText]}>
                  Clear All Data
                </Text>
                <Text style={styles.itemSubtitle}>
                  Delete all reminders and reset the app
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ for seamless reminders
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1f2937',
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
  },
  itemContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  itemIcon: {
    fontSize: 28,
    marginRight: 16,
  },
  itemText: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
  },
  dangerItem: {
    backgroundColor: '#fef2f2',
  },
  dangerText: {
    color: '#dc2626',
  },
  featuresList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  feature: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    padding: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
  },
});
