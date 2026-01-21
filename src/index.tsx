import { NitroModules } from 'react-native-nitro-modules';
import type { PurviNative } from './PurviNative.nitro';

const PurviNativeHybridObject =
  NitroModules.createHybridObject<PurviNative>('PurviNative');

export function multiply(a: number, b: number): number {
  return PurviNativeHybridObject.multiply(a, b);
}
