/**
 * Adapted from https://github.com/purescript/purescript-prelude/blob/master/src/Data/Field.purs
 *
 * @since 2.0.0
 */
import { Eq } from './Eq'
import { Ring } from './Ring'

// -------------------------------------------------------------------------------------
// model
// -------------------------------------------------------------------------------------

/**
 * @category model
 * @since 2.0.0
 */
export interface Field<A> extends Ring<A> {
  readonly degree: (a: A) => number
  readonly div: (x: A, y: A) => A
  readonly mod: (x: A, y: A) => A
}

// -------------------------------------------------------------------------------------
// utils
// -------------------------------------------------------------------------------------

/**
 * The *greatest common divisor* of two values
 *
 * @since 2.0.0
 */
export function gcd<A>(E: Eq<A>, field: Field<A>): (x: A, y: A) => A {
    throw new Error("STUB");
}

/**
 * The *least common multiple* of two values
 *
 * @since 2.0.0
 */
export function lcm<A>(E: Eq<A>, F: Field<A>): (x: A, y: A) => A {
    throw new Error("STUB");
}

// -------------------------------------------------------------------------------------
// deprecated
// -------------------------------------------------------------------------------------

/**
 * Use [`Field`](./number.ts.html#field) instead.
 *
 * @category zone of death
 * @since 2.0.0
 * @deprecated
 */
export const fieldNumber: Field<number> = {
  add: (x, y) => { throw new Error("STUB"); },
  zero: 0,
  mul: (x, y) => { throw new Error("STUB"); },
  one: 1,
  sub: (x, y) => { throw new Error("STUB"); },
  degree: (_) => { throw new Error("STUB"); },
  div: (x, y) => { throw new Error("STUB"); },
  mod: (x, y) => { throw new Error("STUB"); }
}
