/**
 * Hook for accessing date/time formatting functions with current user settings.
 */

import { useCallback } from 'react';
import { useCurrentProfile } from './useCurrentProfile';
import {
  formatAppDate,
  formatAppTime,
  formatAppTimeShort,
  formatAppDateTime,
  formatAppDateTimeShort,
} from '../lib/format-date-time';

export function useDateTimeFormat() {
  const { settings } = useCurrentProfile();

  // Pass only the fields each formatter reads, so each callback changes
  // identity only when those fields change.
  const { dateFormat, timeFormat, customDateFormat, customTimeFormat } = settings;

  const fmtDate = useCallback(
    (date: Date) => formatAppDate(date, { dateFormat, customDateFormat }),
    [dateFormat, customDateFormat]
  );

  const fmtTime = useCallback(
    (date: Date) => formatAppTime(date, { timeFormat, customTimeFormat }),
    [timeFormat, customTimeFormat]
  );

  const fmtTimeShort = useCallback(
    (date: Date) => formatAppTimeShort(date, { timeFormat, customTimeFormat }),
    [timeFormat, customTimeFormat]
  );

  const fmtDateTime = useCallback(
    (date: Date) =>
      formatAppDateTime(date, { dateFormat, timeFormat, customDateFormat, customTimeFormat }),
    [dateFormat, timeFormat, customDateFormat, customTimeFormat]
  );

  const fmtDateTimeShort = useCallback(
    (date: Date) =>
      formatAppDateTimeShort(date, { dateFormat, timeFormat, customDateFormat, customTimeFormat }),
    [dateFormat, timeFormat, customDateFormat, customTimeFormat]
  );

  return { fmtDate, fmtTime, fmtTimeShort, fmtDateTime, fmtDateTimeShort };
}
