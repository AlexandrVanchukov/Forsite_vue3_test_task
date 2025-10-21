export const phoneRegex = /^\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}$/
export const emailRegex = /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const loginRegex = /^[A-Za-z0-9]{6,}$/
export const dateRegex = /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/

import { checkINN } from 'ru-validation-codes';

export function validateINN(innRaw: string): { valid: boolean; type?: 'ul' | 'fl' } {
  const valid = checkINN(innRaw);
  const type = innRaw.length  === 12 ? 'fl' : 'ul';
  return {valid, type}
}
