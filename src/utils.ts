import type { DatePickerOptions, TimePickerOptions } from './types';
import invariant from 'invariant';

export function toMilliseconds(
  options: DatePickerOptions | TimePickerOptions,
  ...keys: string[]
): void {
  keys.forEach((key) => {
    const value = (options as Record<string, unknown>)[key];
    if (value != null && Object.prototype.toString.call(value) === '[object Date]') {
      (options as Record<string, unknown>)[key] = (value as Date).getTime();
    }
  });
}

export function dateToMilliseconds(date: Date | null | undefined): number | undefined {
  if (!date) {
    return undefined;
  }
  return date.getTime();
}

export function sharedPropsValidation({
  value,
  timeZoneName,
  timeZoneOffsetInMinutes,
  minimumDate,
  maximumDate,
}: {
  value: Date;
  timeZoneName?: string | null;
  timeZoneOffsetInMinutes?: number | null;
  minimumDate?: Date | null;
  maximumDate?: Date | null;
}): void {
  invariant(value, 'A date or time must be specified as `value` prop');
  invariant(value instanceof Date, '`value` prop must be an instance of Date object');
  invariant(
    timeZoneName == null || timeZoneOffsetInMinutes == null,
    '`timeZoneName` and `timeZoneOffsetInMinutes` cannot be specified at the same time',
  );

  if (minimumDate && maximumDate) {
    invariant(
      minimumDate <= maximumDate,
      `DateTimePicker: minimumDate (${minimumDate.toISOString()}) is after maximumDate (${maximumDate.toISOString()}). Ensure minimumDate < maximumDate.`,
    );
  }

  if (timeZoneOffsetInMinutes !== undefined) {
    console.warn(
      '`timeZoneOffsetInMinutes` is deprecated and will be removed in a future release. Use `timeZoneName` instead.',
    );
  }
}
