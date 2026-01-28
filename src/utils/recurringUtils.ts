import { RRule, Frequency } from 'rrule';
import { RecurringRule } from '../types';

export const createRRule = (baseDate: Date, rule: RecurringRule): RRule => {
  const options: any = {
    dtstart: baseDate,
  };

  switch (rule.frequency) {
    case 'daily':
      options.freq = Frequency.DAILY;
      options.interval = rule.interval || 1;
      break;
    case 'weekly':
      options.freq = Frequency.WEEKLY;
      options.interval = rule.interval || 1;
      if (rule.daysOfWeek) {
        options.byweekday = rule.daysOfWeek;
      }
      break;
    case 'monthly':
      options.freq = Frequency.MONTHLY;
      options.interval = rule.interval || 1;
      if (rule.dayOfMonth) {
        options.bymonthday = rule.dayOfMonth;
      }
      break;
    case 'yearly':
      options.freq = Frequency.YEARLY;
      options.interval = rule.interval || 1;
      if (rule.monthOfYear) {
        options.bymonth = rule.monthOfYear;
      }
      if (rule.dayOfMonth) {
        options.bymonthday = rule.dayOfMonth;
      }
      break;
  }

  if (rule.endDate) {
    options.until = rule.endDate;
  }

  if (rule.count) {
    options.count = rule.count;
  }

  return new RRule(options);
};

export const getNextOccurrence = (baseDate: Date, rule: RecurringRule): Date | null => {
  try {
    const rrule = createRRule(baseDate, rule);
    const now = new Date();
    const nextDates = rrule.after(now, false);
    return nextDates || null;
  } catch (error) {
    console.error('Error calculating next occurrence:', error);
    return null;
  }
};

export const getRecurringDescription = (rule: RecurringRule): string => {
  const interval = rule.interval > 1 ? `every ${rule.interval} ` : '';
  
  switch (rule.frequency) {
    case 'daily':
      return `Repeats ${interval}${rule.interval > 1 ? 'days' : 'daily'}`;
    case 'weekly':
      if (rule.daysOfWeek && rule.daysOfWeek.length > 0) {
        const days = rule.daysOfWeek.map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ');
        return `Repeats ${interval}week on ${days}`;
      }
      return `Repeats ${interval}weekly`;
    case 'monthly':
      return `Repeats ${interval}monthly`;
    case 'yearly':
      return `Repeats ${interval}yearly`;
    default:
      return 'Custom recurrence';
  }
};
