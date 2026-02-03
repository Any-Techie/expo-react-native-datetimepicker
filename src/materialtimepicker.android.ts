import { TIME_SET_ACTION, DISMISS_ACTION, ANDROID_DISPLAY } from './constants';
import { toMilliseconds } from './utils';
import RNMaterialTimePickerAndroid, {
  type TimePickerOpenParams,
} from './specs/NativeModuleMaterialTimePicker';
import type { TimePickerOptions, DateTimePickerResult } from './types';

export default class MaterialTimePickerAndroid {
  static async open(
    options: TimePickerOptions & Record<string, unknown>,
  ): Promise<DateTimePickerResult> {
    toMilliseconds(options, 'value');
    (options as Record<string, unknown>).display =
      (options as Record<string, unknown>).display || ANDROID_DISPLAY.default;
    return RNMaterialTimePickerAndroid.open(options as unknown as TimePickerOpenParams);
  }

  static async dismiss(): Promise<boolean> {
    return RNMaterialTimePickerAndroid.dismiss();
  }

  static timeSetAction: 'timeSetAction' = TIME_SET_ACTION;
  static dismissedAction: 'dismissedAction' = DISMISS_ACTION;
}
