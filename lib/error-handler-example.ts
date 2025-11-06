/**
 * Example usage of the error handler utility
 * This file shows how to use the error handler in your components
 */

import { getErrorMessage, isValidationError, isNetworkError, getErrorDetails } from './error-handler';

// Example 1: Simple error handling in a component
export function handleApiError(error: any) {
  const message = getErrorMessage(error);
  console.log('Error message:', message);
  return message;
}

// Example 2: More detailed error handling
export function handleDetailedError(error: any) {
  const errorDetails = getErrorDetails(error);
  
  if (errorDetails.isValidation) {
    console.log('Validation error:', errorDetails.message);
    // Handle validation errors specifically
  } else if (errorDetails.isNetwork) {
    console.log('Network error:', errorDetails.message);
    // Handle network errors specifically
  } else {
    console.log('General error:', errorDetails.message);
    // Handle other errors
  }
  
  return errorDetails;
}

// Example 3: Usage in a try-catch block
export async function exampleApiCall() {
  try {
    // Your API call here
    // const result = await someApiCall();
    // return result;
  } catch (error: any) {
    const message = getErrorMessage(error);
    console.error('API call failed:', message);
    throw new Error(message);
  }
}

// Example 4: Usage with toast notifications
export function showErrorToast(error: any, showToast: (message: string, type: 'error' | 'success' | 'info') => void) {
  const message = getErrorMessage(error);
  showToast(message, 'error');
}

// Example 5: Usage with form validation
export function handleFormError(error: any, setFieldError: (field: string, message: string) => void) {
  if (isValidationError(error)) {
    const apiError = error.data.error;
    if (apiError.details) {
      Object.keys(apiError.details).forEach(field => {
        const fieldError = apiError.details[field][0];
        setFieldError(field, fieldError);
      });
    }
  } else {
    const message = getErrorMessage(error);
    console.error('Form error:', message);
  }
}


