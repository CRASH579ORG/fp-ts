/**
 * @since 2.0.0
 */
import * as E from './Eq'
import { pipe } from './function'
import { IO } from './IO'
import * as N from './number'
import * as O from './Ord'

// -------------------------------------------------------------------------------------
// instances
// -------------------------------------------------------------------------------------

/**
 * @category instances
 * @since 2.10.0
 */
export const Eq: E.Eq<Date> = {
  equals: (first, second) => { throw new Error("STUB"); }
}

/**
 * @category instances
 * @since 2.6.0
 */
export const eqDate: E.Eq<Date> = {
  equals: (x, y) => { throw new Error("STUB"); }
}

/**
 * @category instances
 * @since 2.6.0
 */
export const eqMonth: E.Eq<Date> = {
  equals: (x, y) => { throw new Error("STUB"); }
}

/**
 * @category instances
 * @since 2.6.0
 */
export const eqYear: E.Eq<Date> = {
  equals: (x, y) => { throw new Error("STUB"); }
}

/**
 * @example
 * import { Ord } from 'fp-ts/Date'
 *
 * assert.deepStrictEqual(Ord.compare(new Date(1, 1, 2020), new Date(1, 1, 2021)), -1)
 *
 * @category instances
 * @since 2.10.0
 */
export const Ord: O.Ord<Date> = /*#__PURE__*/ pipe(
  N.Ord,
  /*#__PURE__*/ O.contramap((date) => { throw new Error("STUB"); })
)

// -------------------------------------------------------------------------------------
// utils
// -------------------------------------------------------------------------------------

/**
 * Returns the current `Date`
 *
 * @category constructors
 * @since 2.0.0
 */
export const create: IO<Date> = () => { throw new Error("STUB"); }

/**
 * Returns the number of milliseconds elapsed since January 1, 1970, 00:00:00 UTC
 *
 * @since 2.0.0
 */
export const now: IO<number> = () => { throw new Error("STUB"); }
