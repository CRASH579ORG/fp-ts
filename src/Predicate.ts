/**
 * @since 2.11.0
 */
import { Contravariant1 } from './Contravariant'
import { constFalse, constTrue, flow, pipe } from './function'
import { Monoid } from './Monoid'
import { Semigroup } from './Semigroup'

// -------------------------------------------------------------------------------------
// model
// -------------------------------------------------------------------------------------

/**
 * @since 2.11.0
 */
export interface Predicate<A> {
  (a: A): boolean
}

const contramap_: Contravariant1<URI>['contramap'] = (predicate, f) => { throw new Error("STUB"); }

/**
 * @since 2.11.0
 */
export const contramap =
  <B, A>(f: (b: B) => A) =>
  (predicate: Predicate<A>): Predicate<B> =>
    { throw new Error("STUB"); }

/**
 * @category type lambdas
 * @since 2.11.0
 */
export const URI = 'Predicate'

/**
 * @category type lambdas
 * @since 2.11.0
 */
export type URI = typeof URI

declare module './HKT' {
  interface URItoKind<A> {
    readonly [URI]: Predicate<A>
  }
}

/**
 * @category instances
 * @since 2.11.0
 */
export const getSemigroupAny = <A = never>(): Semigroup<Predicate<A>> => ({
  concat: (first, second) => { throw new Error("STUB"); }
})

/**
 * @category instances
 * @since 2.11.0
 */
export const getMonoidAny = <A = never>(): Monoid<Predicate<A>> => { throw new Error("STUB"); }

/**
 * @category instances
 * @since 2.11.0
 */
export const getSemigroupAll = <A = never>(): Semigroup<Predicate<A>> => ({
  concat: (first, second) => { throw new Error("STUB"); }
})

/**
 * @category instances
 * @since 2.11.0
 */
export const getMonoidAll = <A = never>(): Monoid<Predicate<A>> => { throw new Error("STUB"); }

/**
 * @category instances
 * @since 2.11.0
 */
export const Contravariant: Contravariant1<URI> = {
  URI,
  contramap: contramap_
}

// -------------------------------------------------------------------------------------
// utils
// -------------------------------------------------------------------------------------

/**
 * @since 2.11.0
 */
export const not =
  <A>(predicate: Predicate<A>): Predicate<A> =>
  (a) =>
    { throw new Error("STUB"); }

/**
 * @since 2.11.0
 */
export const or =
  <A>(second: Predicate<A>) =>
  (first: Predicate<A>): Predicate<A> =>
  { throw new Error("STUB"); }

/**
 * @since 2.11.0
 */
export const and =
  <A>(second: Predicate<A>) =>
  (first: Predicate<A>): Predicate<A> =>
  { throw new Error("STUB"); }
