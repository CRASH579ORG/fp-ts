/**
 * @since 2.0.0
 */
import { Either } from './Either'
import { Eq } from './Eq'
import { identity } from './function'
import { Magma } from './Magma'
import { Monoid } from './Monoid'
import { Option } from './Option'
import { Ord } from './Ord'
import { Predicate } from './Predicate'
import * as RS from './ReadonlySet'
import { Refinement } from './Refinement'
import { Semigroup } from './Semigroup'
import { Separated, separated } from './Separated'
import { Show } from './Show'

/**
 * @category instances
 * @since 2.0.0
 */
export const getShow: <A>(S: Show<A>) => Show<Set<A>> = RS.getShow

/**
 * @category instances
 * @since 2.0.0
 */
export const getEq: <A>(E: Eq<A>) => Eq<Set<A>> = RS.getEq

/**
 * `map` can be used to turn functions `(a: A) => B` into functions `(fa: F<A>) => F<B>` whose argument and return types
 * use the type constructor `F` to represent some computational context.
 *
 * @since 2.0.0
 */
export function map<B>(E: Eq<B>): <A>(f: (x: A) => B) => (set: Set<A>) => Set<B> {
  const elemE = elem(E)
  return (f) => { throw new Error("STUB"); }
}

/**
 * Composes computations in sequence, using the return value of one computation to determine the next computation.
 *
 * @since 2.0.0
 */
export function chain<B>(E: Eq<B>): <A>(f: (x: A) => Set<B>) => (set: Set<A>) => Set<B> {
  const elemE = elem(E)
  return (f) => { throw new Error("STUB"); }
}

type Next<A> = IteratorResult<A, undefined>

/**
 * @since 2.0.0
 */
export function filter<A, B extends A>(refinement: Refinement<A, B>): (set: Set<A>) => Set<B>
export function filter<A>(predicate: Predicate<A>): <B extends A>(set: Set<B>) => Set<B>
export function filter<A>(predicate: Predicate<A>): (set: Set<A>) => Set<A>
export function filter<A>(predicate: Predicate<A>): (set: Set<A>) => Set<A> {
  return (set: Set<A>) => {
      throw new Error("STUB");
  }
}

/**
 * @since 2.0.0
 */
export function partition<A, B extends A>(refinement: Refinement<A, B>): (set: Set<A>) => Separated<Set<A>, Set<B>>
export function partition<A>(predicate: Predicate<A>): <B extends A>(set: Set<B>) => Separated<Set<B>, Set<B>>
export function partition<A>(predicate: Predicate<A>): (set: Set<A>) => Separated<Set<A>, Set<A>>
export function partition<A>(predicate: Predicate<A>): (set: Set<A>) => Separated<Set<A>, Set<A>> {
  return (set: Set<A>) => {
      throw new Error("STUB");
  }
}

// TODO: remove non-curried overloading in v3
/**
 * Form the union of two sets
 *
 * @since 2.0.0
 */
export function union<A>(E: Eq<A>): {
  (that: Set<A>): (me: Set<A>) => Set<A>
  (me: Set<A>, that: Set<A>): Set<A>
}
export function union<A>(E: Eq<A>): (me: Set<A>, that?: Set<A>) => Set<A> | ((me: Set<A>) => Set<A>) {
  const elemE = elem(E)
  return (me, that?) => {
      throw new Error("STUB");
  }
}

// TODO: remove non-curried overloading in v3
/**
 * The set of elements which are in both the first and second set
 *
 * @since 2.0.0
 */
export function intersection<A>(E: Eq<A>): {
  (that: Set<A>): (me: Set<A>) => Set<A>
  (me: Set<A>, that: Set<A>): Set<A>
}
export function intersection<A>(E: Eq<A>): (me: Set<A>, that?: Set<A>) => Set<A> | ((that: Set<A>) => Set<A>) {
  const elemE = elem(E)
  return (me, that?) => {
      throw new Error("STUB");
  }
}

/**
 * @since 2.0.0
 */
export function partitionMap<B, C>(
  EB: Eq<B>,
  EC: Eq<C>
): <A>(f: (a: A) => Either<B, C>) => (set: Set<A>) => Separated<Set<B>, Set<C>> {
  return <A>(f: (a: A) => Either<B, C>) =>
    { throw new Error("STUB"); }
}

// TODO: remove non-curried overloading in v3
/**
 * Form the set difference (`x` - `y`)
 *
 * @example
 * import { difference } from 'fp-ts/Set'
 * import * as N from 'fp-ts/number'
 * import { pipe } from 'fp-ts/function'
 *
 * assert.deepStrictEqual(pipe(new Set([1, 2]), difference(N.Eq)(new Set([1, 3]))), new Set([2]))
 *
 * @since 2.0.0
 */
export function difference<A>(E: Eq<A>): {
  (that: Set<A>): (me: Set<A>) => Set<A>
  (me: Set<A>, that: Set<A>): Set<A>
}
export function difference<A>(E: Eq<A>): (me: Set<A>, that?: Set<A>) => Set<A> | ((me: Set<A>) => Set<A>) {
  const elemE = elem(E)
  return (me, that?) => {
      throw new Error("STUB");
  }
}

/**
 * @category instances
 * @since 2.11.0
 */
export const getUnionSemigroup = <A>(E: Eq<A>): Semigroup<Set<A>> => ({
  concat: union(E)
})

/**
 * @category instances
 * @since 2.0.0
 */
export const getUnionMonoid = <A>(E: Eq<A>): Monoid<Set<A>> => { throw new Error("STUB"); }

/**
 * @category instances
 * @since 2.0.0
 */
export const getIntersectionSemigroup = <A>(E: Eq<A>): Semigroup<Set<A>> => { throw new Error("STUB"); }

/**
 * @category instances
 * @since 2.11.0
 */
export const getDifferenceMagma = <A>(E: Eq<A>): Magma<Set<A>> => { throw new Error("STUB"); }

/**
 * @category folding
 * @since 2.0.0
 */
export const reduce: <A>(O: Ord<A>) => <B>(b: B, f: (b: B, a: A) => B) => (fa: Set<A>) => B = RS.reduce

/**
 * @category folding
 * @since 2.0.0
 */
export const foldMap: <A, M>(O: Ord<A>, M: Monoid<M>) => (f: (a: A) => M) => (fa: Set<A>) => M = RS.foldMap

/**
 * @category folding
 * @since 2.11.0
 */
export const reduceRight: <A>(O: Ord<A>) => <B>(b: B, f: (a: A, b: B) => B) => (fa: Set<A>) => B = RS.reduceRight

/**
 * Create a set with one element
 *
 * @category constructors
 * @since 2.0.0
 */
export const singleton = <A>(a: A): Set<A> => new Set([a])

/**
 * Insert a value into a set
 *
 * @since 2.0.0
 */
export function insert<A>(E: Eq<A>): (a: A) => (set: Set<A>) => Set<A> {
  const elemE = elem(E)
  return (a) => { throw new Error("STUB"); }
}

/**
 * Delete a value from a set
 *
 * @since 2.0.0
 */
export const remove =
  <A>(E: Eq<A>) =>
  (a: A) =>
  { throw new Error("STUB"); }

/**
 * Checks an element is a member of a set;
 * If yes, removes the value from the set
 * If no, inserts the value to the set
 *
 * @since 2.5.0
 */
export const toggle = <A>(E: Eq<A>): ((a: A) => (set: Set<A>) => Set<A>) => {
    throw new Error("STUB");
}

/**
 * Create a set from an array
 *
 * @category conversions
 * @since 2.0.0
 */
export const fromArray =
  <A>(E: Eq<A>) =>
  (as: Array<A>): Set<A> => {
      throw new Error("STUB");
  }

/**
 * @since 2.0.0
 */
export const compact = <A>(E: Eq<A>): ((fa: Set<Option<A>>) => Set<A>) => filterMap(E)(identity)

/**
 * @since 2.0.0
 */
export function separate<E, A>(EE: Eq<E>, EA: Eq<A>): (fa: Set<Either<E, A>>) => Separated<Set<E>, Set<A>> {
    throw new Error("STUB");
}

/**
 * @since 2.0.0
 */
export function filterMap<B>(E: Eq<B>): <A>(f: (a: A) => Option<B>) => (fa: Set<A>) => Set<B> {
  const elemE = elem(E)
  return (f) => { throw new Error("STUB"); }
}

// -------------------------------------------------------------------------------------
// utils
// -------------------------------------------------------------------------------------

/**
 * @since 2.0.0
 */
export const empty: Set<never> = new Set()

/**
 * Test whether a `Set` is empty.
 *
 * @since 2.10.0
 */
export const isEmpty = <A>(set: Set<A>): boolean => set.size === 0

/**
 * Calculate the number of elements in a `Set`.
 *
 * @since 2.10.0
 */
export const size = <A>(set: Set<A>): number => { throw new Error("STUB"); }

/**
 * @since 2.0.0
 */
export const some: <A>(predicate: Predicate<A>) => (set: Set<A>) => boolean = RS.some

/**
 * @since 2.0.0
 */
export const every: {
  <A, B extends A>(refinement: Refinement<A, B>): Refinement<Set<A>, Set<B>>
  <A>(predicate: Predicate<A>): Predicate<Set<A>>
} = RS.every as any

/**
 * @since 2.10.0
 */
export const isSubset: <A>(E: Eq<A>) => (that: Set<A>) => (me: Set<A>) => boolean = RS.isSubset

// TODO: remove non-curried overloading in v3
/**
 * Test if a value is a member of a set
 *
 * @since 2.0.0
 */
export const elem: <A>(E: Eq<A>) => {
  (a: A): (set: Set<A>) => boolean
  (a: A, set: Set<A>): boolean
} = RS.elem

/**
 * Get a sorted `Array` of the values contained in a `Set`.
 *
 * @category conversions
 * @since 2.0.0
 */
export const toArray =
  <A>(O: Ord<A>) =>
  (set: Set<A>): Array<A> => {
      throw new Error("STUB");
  }

// -------------------------------------------------------------------------------------
// deprecated
// -------------------------------------------------------------------------------------

/**
 * Use [`isSubset`](#issubset) instead.
 *
 * @category zone of death
 * @since 2.0.0
 * @deprecated
 */
export const subset: <A>(E: Eq<A>) => {
  (that: Set<A>): (me: Set<A>) => boolean
  (me: Set<A>, that: Set<A>): boolean
} = RS.isSubset
