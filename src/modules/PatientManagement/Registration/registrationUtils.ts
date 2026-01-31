import type { SampleStatus } from './registrationTypes';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomToken(length: number) {
  let token = '';
  for (let i = 0; i < length; i += 1) {
    token += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return token;
}

function buildId(prefix: string) {
  const date = new Date();
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${prefix}-${year}${month}${day}-${randomToken(5)}`;
}

export function generatePatientId() {
  return buildId('PAT');
}

export function generateVisitId() {
  return buildId('VIS');
}

export function generateSampleId() {
  return buildId('SMP');
}

export function generateSampleBatchId() {
  return buildId('BATCH');
}

export function generateInvoiceId() {
  return buildId('INV');
}

export function generateQueueNumber() {
  const number = Math.floor(100 + Math.random() * 900);
  return `Q-${number}`;
}

export function defaultSampleStatus(): SampleStatus {
  return 'Collected';
}

export function calculateAge(dob: string) {
  if (!dob) return '';
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return String(age);
}

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}
