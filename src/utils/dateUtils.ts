import { format, isToday, isTomorrow, isPast, isThisWeek, addMinutes } from 'date-fns';

export const formatReminderDate = (date: Date): string => {
  if (isToday(date)) {
    return `Today at ${format(date, 'h:mm a')}`;
  }
  
  if (isTomorrow(date)) {
    return `Tomorrow at ${format(date, 'h:mm a')}`;
  }
  
  if (isThisWeek(date)) {
    return format(date, 'EEEE \'at\' h:mm a');
  }
  
  return format(date, 'MMM d, yyyy \'at\' h:mm a');
};

export const isOverdue = (date: Date): boolean => {
  return isPast(date) && !isToday(date);
};

export const getRelativeTimeString = (date: Date): string => {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 0) {
    return 'Overdue';
  }

  if (diffMins < 60) {
    return `in ${diffMins}m`;
  }

  if (diffHours < 24) {
    return `in ${diffHours}h`;
  }

  if (diffDays === 1) {
    return 'Tomorrow';
  }

  return `in ${diffDays}d`;
};

export const calculateSnoozeTime = (minutes: number): Date => {
  return addMinutes(new Date(), minutes);
};
