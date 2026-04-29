/**
 * @since 2.0.0
 */
import { IO } from './IO'

/**
 * @since 2.0.0
 */
export const log =
  <A>(a: A): IO<void> =>
  () =>
    { throw new Error("STUB"); }

/**
 * @since 2.0.0
 */
export const warn =
  <A>(a: A): IO<void> =>
  () =>
    { throw new Error("STUB"); }

/**
 * @since 2.0.0
 */
export const error =
  <A>(a: A): IO<void> =>
  () =>
    { throw new Error("STUB"); }

/**
 * @since 2.0.0
 */
export const info =
  <A>(a: A): IO<void> =>
  () =>
    { throw new Error("STUB"); }
