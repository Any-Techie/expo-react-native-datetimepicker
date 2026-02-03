import { DATE_SET_ACTION, DISMISS_ACTION, ANDROID_DISPLAY } from './constants';
import { toMilliseconds } from './utils';
import RNDatePickerAndroid, {
  type DatePickerOpenParams,
} from './specs/NativeModuleDatePicker';
import type { DatePickerOptions, DateTimePickerResult } from './types';

export default class DatePickerAndroid {
  static async open(
    options: DatePickerOptions & Record<string, unknown>,
  ): Promise<DateTimePickerResult> {
    toMilliseconds(options, 'value', 'minimumDate', 'maximumDate');
    (options as Record<string, unknown>).display =
      (options as Record<string, unknown>).display || ANDROID_DISPLAY.default;
    return RNDatePickerAndroid.open(options as unknown as DatePickerOpenParams);
  }

  static async dismiss(): Promise<boolean> {
    return RNDatePickerAndroid.dismiss();
  }

  static dateSetAction: 'dateSetAction' = DATE_SET_ACTION;
  static dismissedAction: 'dismissedAction' = DISMISS_ACTION;
}
