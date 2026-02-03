import type { Ref, SyntheticEvent } from 'react';
import type { ColorValue, ViewProps } from 'react-native';

export type IOSMode = 'date' | 'time' | 'datetime' | 'countdown';
export type AndroidMode = 'date' | 'time';
export type Display = 'spinner' | 'default' | 'clock' | 'calendar';
export type IOSDisplay = 'default' | 'compact' | 'inline' | 'spinner';
export type MinuteInterval = 1 | 2 | 3 | 4 | 5 | 6 | 10 | 12 | 15 | 20 | 30;
export type Design = 'default' | 'material';
export type InputMode = 'default' | 'keyboard';
export type DAY_OF_WEEK = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Theme variant for the picker. Use 'system' or leave undefined to follow
 * the device/app appearance (theme-responsive). Use 'light' or 'dark' to fix the theme.
 */
export type ThemeVariant = 'light' | 'dark' | 'system';

export type Event = SyntheticEvent<
  Readonly<{
    timestamp: number;
  }>
>;

export type EvtTypes = 'set' | 'neutralButtonPressed' | 'dismissed';

export type DateTimePickerEvent = {
  type: EvtTypes;
  nativeEvent: {
    timestamp: number;
    utcOffset: number;
  };
};

type BaseOptions = {
  value: Date;
  onChange?: (event: DateTimePickerEvent, date?: Date) => void;
};

type DateOptions = BaseOptions & {
  maximumDate?: Date;
  minimumDate?: Date;
};

type TimeOptions = Readonly<
  BaseOptions & {
    is24Hour?: boolean;
  }
>;

export type BaseProps = Readonly<
  Omit<ViewProps, 'children'> &
    DateOptions & {
      timeZoneName?: string;
      timeZoneOffsetInMinutes?: number;
    }
>;

export type IOSNativeProps = Readonly<
  BaseProps & {
    locale?: string;
    minuteInterval?: MinuteInterval;
    mode?: IOSMode;
    timeZoneOffsetInMinutes?: number;
    textColor?: string;
    accentColor?: string;
    /** 'system' or undefined = follow device/app appearance (theme-responsive). */
    themeVariant?: ThemeVariant;
    display?: IOSDisplay;
    disabled?: boolean;
  }
>;

export type ButtonType = { label?: string; textColor?: ColorValue };

export type AndroidNativeProps = Readonly<
  BaseProps &
    DateOptions &
    TimeOptions & {
      mode?: AndroidMode;
      display?: Display;
      minuteInterval?: MinuteInterval;
      positiveButton?: ButtonType;
      neutralButton?: ButtonType;
      negativeButton?: ButtonType;
      neutralButtonLabel?: string;
      positiveButtonLabel?: string;
      negativeButtonLabel?: string;
      firstDayOfWeek?: DAY_OF_WEEK;
      onError?: (arg: Error) => void;
      initialInputMode?: InputMode;
      title?: string;
      fullscreen?: boolean;
      design?: Design;
      startOnYearSelection?: boolean;
    }
>;

export type DatePickerOptions = DateOptions & {
  display?: Display;
};

export type TimePickerOptions = TimeOptions & {
  display?: Display;
};

export type DateTimePickerResult = Readonly<{
  action: 'timeSetAction' | 'dateSetAction' | 'dismissedAction' | 'neutralButtonAction';
  timestamp: number;
  utcOffset: number;
}>;

export type RCTDateTimePickerNative = import('react-native').NativeMethods;
export type NativeRef = {
  current: Ref<RCTDateTimePickerNative> | null;
};

export type WindowsDatePickerChangeEvent = {
  nativeEvent: {
    newDate: number;
  };
};

export type WindowsMode = 'date' | 'time';

export type WindowsNativeProps = Readonly<
  BaseProps &
    DateOptions &
    TimeOptions & {
      mode?: WindowsMode;
      display?: Display;
      placeholderText?: string;
      dateFormat?: 'day month year' | 'dayofweek day month' | 'longdate' | 'shortdate';
      dayOfWeekFormat?:
        | '{dayofweek.abbreviated(2)}'
        | '{dayofweek.abbreviated(3)}'
        | '{dayofweek.full}';
      firstDayOfWeek?: DAY_OF_WEEK;
      timeZoneOffsetInSeconds?: number;
      is24Hour?: boolean;
      minuteInterval?: number;
      accessibilityLabel?: string;
    }
>;

export type NativeEventIOS = SyntheticEvent<
  Readonly<{
    timestamp: number;
    utcOffset: number;
  }>
>;
