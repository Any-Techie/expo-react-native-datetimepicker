import { ANDROID_DISPLAY, ANDROID_MODE } from './constants';
import defaultPickers from './picker';
import type { AndroidNativeProps, DateTimePickerResult } from './types';
import { sharedPropsValidation } from './utils';
import invariant from 'invariant';
import { processColor } from 'react-native';
import MaterialDatePickerAndroid from './materialdatepicker.android';
import MaterialTimePickerAndroid from './materialtimepicker.android';

type ProcessedButton = {
  label?: string;
  textColor?: number | null;
};

export type OpenParams = {
  value: number;
  display?: AndroidNativeProps['display'];
  is24Hour?: AndroidNativeProps['is24Hour'];
  minimumDate?: AndroidNativeProps['minimumDate'];
  maximumDate?: AndroidNativeProps['maximumDate'];
  minuteInterval?: AndroidNativeProps['minuteInterval'];
  timeZoneOffsetInMinutes?: AndroidNativeProps['timeZoneOffsetInMinutes'];
  timeZoneName?: AndroidNativeProps['timeZoneName'];
  testID?: AndroidNativeProps['testID'];
  firstDayOfWeek?: AndroidNativeProps['firstDayOfWeek'];
  dialogButtons: {
    positive: ProcessedButton;
    negative: ProcessedButton;
    neutral: ProcessedButton;
  };
  initialInputMode?: AndroidNativeProps['initialInputMode'];
  title?: AndroidNativeProps['title'];
  design?: AndroidNativeProps['design'];
  fullscreen?: AndroidNativeProps['fullscreen'];
  startOnYearSelection?: AndroidNativeProps['startOnYearSelection'];
};

export type PresentPickerCallback = (params: OpenParams) => Promise<DateTimePickerResult>;

function getOpenPicker(
  mode: AndroidNativeProps['mode'],
  design?: AndroidNativeProps['design'],
): PresentPickerCallback {
  const pickers = design === 'material' ? materialPickers : defaultPickers;

  if (mode === ANDROID_MODE.time) {
    return (params: OpenParams) =>
      pickers.time.open({
        ...params,
        value: new Date(params.value),
      } as Parameters<typeof pickers.time.open>[0]);
  }
  return (params: OpenParams) =>
    pickers.date.open({
      ...params,
      value: new Date(params.value),
    } as Parameters<typeof pickers.date.open>[0]);
}

function validateAndroidProps(props: AndroidNativeProps): void {
  sharedPropsValidation({
    value: props.value,
    timeZoneName: props.timeZoneName,
    timeZoneOffsetInMinutes: props.timeZoneOffsetInMinutes,
    minimumDate: props.minimumDate,
    maximumDate: props.maximumDate,
  });

  if (props.design !== 'material') {
    validateMaterial3PropsNotUsed(props);
  }

  const { mode, display } = props;
  invariant(
    !(display === ANDROID_DISPLAY.calendar && mode === ANDROID_MODE.time) &&
      !(display === ANDROID_DISPLAY.clock && mode === ANDROID_MODE.date),
    `display: ${display} and mode: ${mode} cannot be used together.`,
  );
  if (
    props?.positiveButtonLabel !== undefined ||
    props?.negativeButtonLabel !== undefined ||
    props?.neutralButtonLabel !== undefined
  ) {
    console.warn(
      'positiveButtonLabel, negativeButtonLabel and neutralButtonLabel are deprecated. ' +
        'Use positive / negative / neutralButton prop instead.',
    );
  }
}

function validateMaterial3PropsNotUsed(props: AndroidNativeProps): void {
  if (props.initialInputMode) {
    console.warn('initialInputMode prop is not supported in default pickers.');
  }
  if (props.title !== undefined) {
    console.warn('title prop is not supported in default pickers.');
  }
  if (props.fullscreen !== undefined) {
    console.warn('fullscreen prop is not supported in default pickers.');
  }
}

export const materialPickers = {
  [ANDROID_MODE.date]: MaterialDatePickerAndroid,
  [ANDROID_MODE.time]: MaterialTimePickerAndroid,
};

export { getOpenPicker, validateAndroidProps };
