import { ApiError } from './ApiError';

/**
 * Asserts that a value is non-null. Throws ApiError.notFound otherwise.
 * Use in services after findById/findOne to avoid repeated if (!x) throw ...
 */
export function assertFound<T>(value: T | null | undefined, message = 'Resource not found'): asserts value is T {
  if (value == null) {
    throw ApiError.notFound(message);
  }
}
