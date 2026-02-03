import { requireNativeComponent, StyleSheet } from 'react-native';
import type {
  WindowsNativeProps,
  WindowsDatePickerChangeEvent,
  DateTimePickerEvent,
} from './types';
import * as React from 'react';
import { EVENT_TYPE_SET, WINDOWS_MODE } from './constants';
import { sharedPropsValidation } from './utils';

const styles = StyleSheet.create({
  rnDatePicker: {
    height: 32,
    width: 150,
  },
});

const RNDateTimePickerWindows = requireNativeComponent<{
  accessibilityLabel?: string;
  dayOfWeekFormat?: string;
  dateFormat?: string;
  firstDayOfWeek?: number;
  maxDate?: number;
  minDate?: number;
  onChange?: (event: WindowsDatePickerChangeEvent) => void;
  placeholderText?: string;
  selectedDate?: number;
  style?: unknown;
  timeZoneOffsetInSeconds?: number;
}>('RNDateTimePickerWindows');

const RNTimePickerWindows = requireNativeComponent<{
  style?: unknown;
  is24Hour?: boolean;
  selectedTime?: number;
  minuteInterval?: number;
  onChange?: (event: WindowsDatePickerChangeEvent) => void;
}>('RNTimePickerWindows');

export default function DateTimePickerWindows(
  props: WindowsNativeProps,
): React.ReactElement | null {
  sharedPropsValidation({ value: props?.value });

  const localProps = {
    accessibilityLabel: props.accessibilityLabel,
    dayOfWeekFormat: props.dayOfWeekFormat,
    dateFormat: props.dateFormat,
    firstDayOfWeek: props.firstDayOfWeek,
    maxDate: props.maximumDate ? props.maximumDate.getTime() : undefined,
    minDate: props.minimumDate ? props.minimumDate.getTime() : undefined,
    onChange: props.onChange,
    placeholderText: props.placeholderText,
    selectedDate: props.value ? props.value.getTime() : undefined,
    style: [styles.rnDatePicker, props.style],
  };

  const _onChange = (event: WindowsDatePickerChangeEvent) => {
    const { onChange } = props;
    const unifiedEvent: DateTimePickerEvent = {
      ...event,
      nativeEvent: {
        ...event.nativeEvent,
        timestamp: event.nativeEvent.newDate,
        utcOffset: 0,
      },
      type: EVENT_TYPE_SET,
    };
    onChange?.(unifiedEvent, new Date(event.nativeEvent.newDate));
  };

  const timezoneOffsetInSeconds =
    props.timeZoneOffsetInSeconds ??
    (props.value != null ? -60 * props.value.getTimezoneOffset() : undefined);

  const { mode } = props;

  if (mode === WINDOWS_MODE.date || mode == null) {
    return (
      <RNDateTimePickerWindows
        {...localProps}
        onChange={_onChange}
        timeZoneOffsetInSeconds={timezoneOffsetInSeconds}
      />
    );
  }
  if (mode === WINDOWS_MODE.time) {
    return (
      <RNTimePickerWindows
        style={props.style}
        is24Hour={props.is24Hour}
        selectedTime={localProps.selectedDate}
        minuteInterval={props.minuteInterval}
        onChange={_onChange}
      />
    );
  }
  console.error(`RNDateTimePicker: unknown mode ${mode}`);
  return null;
}
