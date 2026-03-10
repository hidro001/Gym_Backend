/**
 * Asserts that a value is non-null. Throws ApiError.notFound otherwise.
 * Use in services after findById/findOne to avoid repeated if (!x) throw ...
 */
export declare function assertFound<T>(value: T | null | undefined, message?: string): asserts value is T;
//# sourceMappingURL=assertFound.d.ts.map