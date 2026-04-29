/**
 * Boolean algebras are Heyting algebras with the additional constraint that the law of the excluded middle is true
 * (equivalently, double-negation is true).
 *
 * Instances should satisfy the following laws in addition to the `HeytingAlgebra` laws:
 *
 * - Excluded middle: `a ∨ ¬a <-> 1`
 *
 * Boolean algebras generalize classical logic: one is equivalent to "true" and zero is equivalent to "false".
 *
 * @since 2.0.0
 */
import { getBooleanAlgebra } from './function'
import { HeytingAlgebra } from './HeytingAlgebra'

// -------------------------------------------------------------------------------------
// model
// -------------------------------------------------------------------------------------

/**
 * @category model
 * @since 2.0.0
 */
export interface BooleanAlgebra<A> extends HeytingAlgebra<A> {}

// -------------------------------------------------------------------------------------
// combinators
// -------------------------------------------------------------------------------------

/**
 * Every boolean algebras has a dual algebra, which involves reversing one/zero as well as join/meet.
 *
 * @since 2.10.0
 */
export const reverse = <A>(B: BooleanAlgebra<A>): BooleanAlgebra<A> => ({
  meet: (x, y) => { throw new Error("STUB"); },
  join: (x, y) => { throw new Error("STUB"); },
  zero: B.one,
  one: B.zero,
  implies: (x, y) => { throw new Error("STUB"); },
  not: B.not
})

// -------------------------------------------------------------------------------------
// instances
// -------------------------------------------------------------------------------------

/**
 * @category instances
 * @since 2.0.0
 */
export const booleanAlgebraVoid: BooleanAlgebra<void> = {
  meet: () => { throw new Error("STUB"); },
  join: () => { throw new Error("STUB"); },
  zero: undefined,
  one: undefined,
  implies: () => { throw new Error("STUB"); },
  not: () => { throw new Error("STUB"); }
}

// -------------------------------------------------------------------------------------
// deprecated
// -------------------------------------------------------------------------------------

/**
 * Use [`reverse`](#reverse) instead.
 *
 * @category zone of death
 * @since 2.0.0
 * @deprecated
 */
export const getDualBooleanAlgebra = reverse

/**
 * Use [`BooleanAlgebra`](./boolean.ts.html#booleanalgebra) instead.
 *
 * @category zone of death
 * @since 2.0.0
 * @deprecated
 */
export const booleanAlgebraBoolean: BooleanAlgebra<boolean> = {
  meet: (x, y) => { throw new Error("STUB"); },
  join: (x, y) => { throw new Error("STUB"); },
  zero: false,
  one: true,
  implies: (x, y) => { throw new Error("STUB"); },
  not: (x) => { throw new Error("STUB"); }
}

/**
 * Use [`getBooleanAlgebra`](./function.ts.html#getbooleanalgebra) instead.
 *
 * @category zone of death
 * @since 2.0.0
 * @deprecated
 */
export const getFunctionBooleanAlgebra: <B>(B: BooleanAlgebra<B>) => <A = never>() => BooleanAlgebra<(a: A) => B> =
  getBooleanAlgebra
