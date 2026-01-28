import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Reminder, CATEGORIES } from '../types';
import { formatReminderDate, isOverdue, getRelativeTimeString } from '../utils/dateUtils';
import { getRecurringDescription } from '../utils/recurringUtils';

interface ReminderCardProps {
  reminder: Reminder;
  onPress: () => void;
  onToggleComplete: () => void;
  onDelete: () => void;
  onSnooze?: (minutes: number) => void;
}

export const ReminderCard: React.FC<ReminderCardProps> = ({
  reminder,
  onPress,
  onToggleComplete,
  onDelete,
}) => {
  const category = CATEGORIES.find(c => c.id === reminder.category);
  const color = reminder.color || category?.color || '#3b82f6';
  const overdue = !reminder.completed && isOverdue(reminder.dueDate);

  const handleDelete = () => {
    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  return (
    <TouchableOpacity
      style={[styles.container, reminder.completed && styles.completed]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.colorBar, { backgroundColor: color }]} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.checkbox,
              reminder.completed && styles.checkboxCompleted,
              { borderColor: color },
              reminder.completed && { backgroundColor: color },
            ]}
            onPress={onToggleComplete}
          >
            {reminder.completed && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>

          <View style={styles.textContainer}>
            <Text
              style={[
                styles.title,
                reminder.completed && styles.titleCompleted,
              ]}
              numberOfLines={2}
            >
              {reminder.title}
            </Text>
            
            {reminder.description && (
              <Text style={styles.description} numberOfLines={2}>
                {reminder.description}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.dateContainer}>
            <Text style={[styles.date, overdue && styles.overdueText]}>
              {reminder.snoozedUntil
                ? `Snoozed until ${formatReminderDate(reminder.snoozedUntil)}`
                : formatReminderDate(reminder.dueDate)}
            </Text>
            {!reminder.completed && (
              <Text style={[styles.relative, overdue && styles.overdueText]}>
                {getRelativeTimeString(reminder.snoozedUntil || reminder.dueDate)}
              </Text>
            )}
          </View>

          {reminder.recurring && (
            <Text style={styles.recurring}>
              🔄 {getRecurringDescription(reminder.recurring)}
            </Text>
          )}

          {category && (
            <View style={[styles.badge, { backgroundColor: `${color}20` }]}>
              <Text style={[styles.badgeText, { color }]}>{category.label}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteText}>×</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  completed: {
    opacity: 0.6,
  },
  colorBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  content: {
    padding: 16,
    paddingLeft: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxCompleted: {
    borderWidth: 0,
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  footer: {
    marginTop: 8,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  date: {
    fontSize: 13,
    color: '#6b7280',
  },
  relative: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  overdueText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  recurring: {
    fontSize: 12,
    color: '#8b5cf6',
    marginBottom: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    fontSize: 20,
    color: '#ef4444',
    fontWeight: 'bold',
  },
});
