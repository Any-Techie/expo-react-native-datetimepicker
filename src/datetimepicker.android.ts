import { ANDROID_DISPLAY, ANDROID_MODE } from './constants';
import { useEffect } from 'react';
import type { AndroidNativeProps } from './types';
import { validateAndroidProps } from './androidUtils';
import { DateTimePickerAndroid } from './DateTimePickerAndroid.android';

export default function RNDateTimePickerAndroid(props: AndroidNativeProps): null {
  validateAndroidProps(props);
  const {
    mode = ANDROID_MODE.date,
    display = ANDROID_DISPLAY.default,
    value,
    onChange,
    is24Hour,
    minimumDate,
    maximumDate,
    minuteInterval,
    onError,
    timeZoneOffsetInMinutes,
    timeZoneName,
    positiveButton,
    negativeButton,
    neutralButton,
    positiveButtonLabel,
    negativeButtonLabel,
    neutralButtonLabel,
    testID,
    firstDayOfWeek,
    title,
    initialInputMode,
    design,
    fullscreen,
    startOnYearSelection,
  } = props;
  const valueTimestamp = value.getTime();

  useEffect(() => {
    return () => {
      void DateTimePickerAndroid.dismiss(mode, design);
    };
  }, [mode, design]);

  useEffect(
    function showOrUpdatePicker() {
      const params: AndroidNativeProps = {
        mode,
        value: new Date(valueTimestamp),
        display,
        is24Hour,
        minimumDate,
        maximumDate,
        minuteInterval,
        timeZoneOffsetInMinutes,
        timeZoneName,
        onError,
        onChange,
        positiveButton,
        negativeButton,
        neutralButton,
        positiveButtonLabel,
        negativeButtonLabel,
        neutralButtonLabel,
        testID,
        firstDayOfWeek,
        title,
        initialInputMode,
        design,
        fullscreen,
        startOnYearSelection,
      };
      DateTimePickerAndroid.open(params);
    },
    [onChange, valueTimestamp, mode],
  );

  return null;
}
