export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  export const validatePassword = (password: string): { valid: boolean; message?: string } => {
    if (password.length < 6) {
      return { valid: false, message: 'Password must be at least 6 characters long' };
    }
    return { valid: true };
  };
  
  export const validateTaskStatus = (status: string): boolean => {
    return ['PENDING', 'COMPLETED'].includes(status);
  };
  
  export const sanitizeString = (str: string): string => {
    return str.trim();
  };