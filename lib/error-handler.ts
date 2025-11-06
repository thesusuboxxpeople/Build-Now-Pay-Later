/**
 * Error handling utilities for API responses
 */

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details: Record<string, string[]>;
  };
}

export interface ApiErrorResponse {
  data?: ApiError;
  message?: string;
  status?: string;
}

/**
 * Extract error message from API error response
 * @param error - The error object from RTK Query or fetch
 * @returns Formatted error message
 */
export function getErrorMessage(error: ApiErrorResponse): string {
  // If it's an API error with the expected structure
  if (error?.data?.error) {
    const apiError = error.data;
    
    // If there are validation details, show the first field error
    if (apiError.error.details && Object.keys(apiError.error.details).length > 0) {
      const firstField = Object.keys(apiError.error.details)[0];
      const firstError = apiError.error.details[firstField][0];
      return firstError;
    }
    
    // Otherwise, return the general error message
    return apiError.error.message;
  }
  
  // If it's a network error
  if (error?.status === 'FETCH_ERROR') {
    return 'Network error. Please check your connection and try again.';
  }
  
  // If it's a generic error message
  if (error?.message) {
    return error.message;
  }
  
  // Default fallback
  return 'An error occurred. Please try again.';
}

/**
 * Check if error is a validation error
 * @param error - The error object
 * @returns boolean indicating if it's a validation error
 */
export function isValidationError(error: ApiErrorResponse): boolean {
  return error?.data?.error?.code === 'validation_error';
}

/**
 * Check if error is a network error
 * @param error - The error object
 * @returns boolean indicating if it's a network error
 */
export function isNetworkError(error: ApiErrorResponse): boolean {
  return error?.status === 'FETCH_ERROR';
}

/**
 * Get error details for debugging
 * @param error - The error object
 * @returns Error details object
 */
export function getErrorDetails(error: ApiErrorResponse) {
  return {
    message: getErrorMessage(error),
    isValidation: isValidationError(error),
    isNetwork: isNetworkError(error),
    originalError: error,
  };
}


