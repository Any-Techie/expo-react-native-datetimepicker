declare module 'invariant' {
  function invariant(condition: unknown, message: string): asserts condition;
  export = invariant;
}
