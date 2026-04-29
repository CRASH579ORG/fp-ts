/**
 * Mutable references in the `IO` monad
 *
 * @since 2.0.0
 */
import { IO } from './IO'

/**
 * @example
 * import { flatMap } from 'fp-ts/IO'
 * import { newIORef } from 'fp-ts/IORef'
 *
 * assert.strictEqual(flatMap(newIORef(1), ref => flatMap(ref.write(2), () => ref.read))(), 2)
 *
 * @category model
 * @since 2.0.0
 */
export class IORef<A> {
  /**
   * @since 2.0.0
   */
  readonly read: IO<A>
  constructor(private value: A) {
    this.read = () => { throw new Error("STUB"); }
    this.write = this.write.bind(this)
    this.modify = this.modify.bind(this)
  }
  /**
   * @since 2.0.0
   */
  write(a: A): IO<void> {
      throw new Error("STUB");
  }
  /**
   * @since 2.0.0
   */
  modify(f: (a: A) => A): IO<void> {
      throw new Error("STUB");
  }
}

/**
 * @category constructors
 * @since 2.0.0
 */
export function newIORef<A>(a: A): IO<IORef<A>> {
    throw new Error("STUB");
}
