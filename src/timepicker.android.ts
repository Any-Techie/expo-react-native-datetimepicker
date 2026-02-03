import { TIME_SET_ACTION, DISMISS_ACTION, ANDROID_DISPLAY } from './constants';
import { toMilliseconds } from './utils';
import RNTimePickerAndroid from './specs/NativeModuleTimePicker';
import type { TimePickerOptions, DateTimePickerResult } from './types';

export default class TimePickerAndroid {
  static async open(
    options: TimePickerOptions & Record<string, unknown>,
  ): Promise<DateTimePickerResult> {
    toMilliseconds(options, 'value');
    (options as Record<string, unknown>).display =
      (options as Record<string, unknown>).display || ANDROID_DISPLAY.default;
    return RNTimePickerAndroid.open(
      options as unknown as import('./specs/NativeModuleTimePicker').TimePickerOpenParams,
    );
  }

  static async dismiss(): Promise<boolean> {
    return RNTimePickerAndroid.dismiss();
  }

  static timeSetAction: 'timeSetAction' = TIME_SET_ACTION;
  static dismissedAction: 'dismissedAction' = DISMISS_ACTION;
}
