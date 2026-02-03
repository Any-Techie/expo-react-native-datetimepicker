import { useEffect } from 'react';
import { Platform } from 'react-native';
import type { BaseProps } from './types';

export default function DateTimePicker(_props: BaseProps): null {
  useEffect(() => {
    console.warn(`DateTimePicker is not supported on: ${Platform.OS}`);
  }, []);
  return null;
}
