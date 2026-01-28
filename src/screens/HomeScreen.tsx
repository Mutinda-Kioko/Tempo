import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { useReminders } from '../contexts/RemindersContext';
import { ReminderCard } from '../components/ReminderCard';
import { AddReminderModal } from '../components/AddReminderModal';
import { Reminder } from '../types';

type FilterType = 'all' | 'active' | 'completed';

export const HomeScreen = () => {
  const { reminders, loading, addReminder, updateReminder, deleteReminder, toggleComplete, refreshReminders } =
    useReminders();
  const [modalVisible, setModalVisible] = useState(false);
  const [filter, setFilter] = useState<FilterType>('active');
  const [refreshing, setRefreshing] = useState(false);

  const filteredReminders = useMemo(() => {
    let filtered = reminders;

    switch (filter) {
      case 'active':
        filtered = reminders.filter(r => !r.completed);
        break;
      case 'completed':
        filtered = reminders.filter(r => r.completed);
        break;
      default:
        filtered = reminders;
    }

    return filtered.sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      const dateA = a.snoozedUntil || a.dueDate;
      const dateB = b.snoozedUntil || b.dueDate;
      return dateA.getTime() - dateB.getTime();
    });
  }, [reminders, filter]);

  const stats = useMemo(() => {
    const active = reminders.filter(r => !r.completed).length;
    const completed = reminders.filter(r => r.completed).length;
    const overdue = reminders.filter(
      r => !r.completed && r.dueDate < new Date()
    ).length;

    return { active, completed, overdue, total: reminders.length };
  }, [reminders]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshReminders();
    setRefreshing(false);
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyTitle}>No reminders yet</Text>
      <Text style={styles.emptyText}>
        Tap the + button to create your first reminder
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Tempo</Text>
          <Text style={styles.headerSubtitle}>
            {stats.active} active · {stats.completed} completed
          </Text>
        </View>
      </View>

      <View style={styles.filterContainer}>
        {(['all', 'active', 'completed'] as FilterType[]).map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
            <View style={[styles.badge, filter === f && styles.badgeActive]}>
              <Text style={[styles.badgeText, filter === f && styles.badgeTextActive]}>
                {f === 'all' ? stats.total : f === 'active' ? stats.active : stats.completed}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {stats.overdue > 0 && filter === 'active' && (
        <View style={styles.overdueAlert}>
          <Text style={styles.overdueText}>
            ⚠️ {stats.overdue} {stats.overdue === 1 ? 'reminder is' : 'reminders are'} overdue
          </Text>
        </View>
      )}

      <FlatList
        data={filteredReminders}
        renderItem={({ item }) => (
          <ReminderCard
            reminder={item}
            onPress={() => {}}
            onToggleComplete={() => toggleComplete(item.id)}
            onDelete={() => deleteReminder(item.id)}
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.list,
          filteredReminders.length === 0 && styles.listEmpty,
        ]}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>

      <AddReminderModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={addReminder}
      />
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
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#fff',
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    gap: 6,
  },
  filterButtonActive: {
    backgroundColor: '#3b82f6',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterTextActive: {
    color: '#fff',
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeActive: {
    backgroundColor: '#60a5fa',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6b7280',
  },
  badgeTextActive: {
    color: '#fff',
  },
  overdueAlert: {
    backgroundColor: '#fef2f2',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#fecaca',
  },
  overdueText: {
    fontSize: 13,
    color: '#dc2626',
    fontWeight: '600',
    textAlign: 'center',
  },
  list: {
    paddingVertical: 16,
  },
  listEmpty: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabIcon: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
});
