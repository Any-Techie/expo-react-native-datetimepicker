import React from 'react';
import RNDateTimePicker from './specs/DateTimePickerNativeComponent';
import { dateToMilliseconds, sharedPropsValidation } from './utils';
import { resolveThemeVariant } from './useDateTimePickerTheme';
import { IOS_DISPLAY, EVENT_TYPE_SET, EVENT_TYPE_DISMISSED, IOS_MODE } from './constants';
import { Platform } from 'react-native';
import type {
  DateTimePickerEvent,
  NativeEventIOS,
  IOSNativeProps,
  IOSDisplay,
} from './types';

const getDisplaySafe = (display: IOSDisplay): IOSDisplay => {
  const majorVersionIOS = parseInt(Platform.Version as string, 10);
  if (display === IOS_DISPLAY.inline && majorVersionIOS < 14) {
    return IOS_DISPLAY.spinner;
  }
  if (majorVersionIOS < 14) {
    return IOS_DISPLAY.spinner;
  }
  return display;
};

export default function Picker({
  value,
  locale,
  maximumDate,
  minimumDate,
  minuteInterval,
  timeZoneOffsetInMinutes,
  timeZoneName,
  textColor,
  accentColor,
  themeVariant,
  onChange,
  mode = IOS_MODE.date,
  display: providedDisplay = IOS_DISPLAY.default,
  disabled = false,
  ...other
}: IOSNativeProps): React.ReactElement {
  sharedPropsValidation({
    value,
    timeZoneOffsetInMinutes,
    timeZoneName,
    minimumDate,
    maximumDate,
  });

  const display = getDisplaySafe(providedDisplay);
  const themeVariantResolved = resolveThemeVariant(themeVariant);

  const _onChange = (event: {
    nativeEvent: { timestamp: number; utcOffset: number };
  }) => {
    const timestamp = event.nativeEvent.timestamp;
    const unifiedEvent: DateTimePickerEvent = {
      type: EVENT_TYPE_SET,
      nativeEvent: {
        timestamp: event.nativeEvent.timestamp,
        utcOffset: event.nativeEvent.utcOffset,
      },
    };
    const date = timestamp !== undefined ? new Date(timestamp) : undefined;
    onChange?.(unifiedEvent, date);
  };

  const onDismiss = () => {
    onChange?.(
      {
        type: EVENT_TYPE_DISMISSED,
        nativeEvent: {
          timestamp: value.getTime(),
          utcOffset: 0,
        },
      },
      value,
    );
  };

  return (
    <RNDateTimePicker
      {...other}
      date={dateToMilliseconds(value)}
      locale={locale != null && locale !== '' ? locale : undefined}
      maximumDate={dateToMilliseconds(maximumDate)}
      minimumDate={dateToMilliseconds(minimumDate)}
      mode={mode}
      minuteInterval={minuteInterval}
      timeZoneOffsetInMinutes={timeZoneOffsetInMinutes}
      timeZoneName={timeZoneName}
      onChange={_onChange}
      onPickerDismiss={onDismiss}
      textColor={textColor}
      accentColor={accentColor}
      themeVariant={themeVariantResolved}
      onStartShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      displayIOS={display}
      enabled={disabled !== true}
    />
  );
}
