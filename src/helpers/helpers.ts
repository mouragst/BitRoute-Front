import type { TFunction } from 'i18next';

export function detectLanguage(content: string): string {
  if (content.includes('import React') || content.includes('export default') || content.includes('useState')) return 'tsx';
  if (content.includes('function') && content.includes('=>')) return 'javascript';
  if (content.includes('def ') || (content.includes('import ') && content.includes('from '))) return 'python';
  if (content.includes('<?php')) return 'php';
  if (content.includes('public class') || content.includes('System.out')) return 'java';
  if (content.includes('using System') || content.includes('namespace ')) return 'csharp';
  if (content.includes('SELECT') || content.includes('CREATE TABLE')) return 'sql';
  if (content.includes('version:') && content.includes('services:')) return 'yaml';
  if (content.includes('server {') || content.includes('location ')) return 'nginx';
  if (content.includes('{') && content.includes('}') && content.includes(':')) return 'json';
  if (content.includes('<!DOCTYPE') || content.includes('<html')) return 'html';
  if (content.includes('<') && content.includes('/>')) return 'xml';
  return 'text';
}

export function getTimeAgo(date: Date, t: TFunction): string {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / 60000);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInMinutes < 1) return t('content.timeAgo.justNow');
  if (diffInMinutes < 60) return t('content.timeAgo.minutesAgo', { count: diffInMinutes });
  if (diffInHours < 24) return t('content.timeAgo.hoursAgo', { count: diffInHours });
  return t('content.timeAgo.daysAgo', { count: diffInDays });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDate(date: Date): string {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getExpirationText(expirationLengthInMinutes: number | null, t: TFunction): string {
  if (!expirationLengthInMinutes) return t('content.expiration.never');
  const hours = Math.floor(expirationLengthInMinutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);

  if (months > 0) return t('content.expiration.months', { count: months });
  if (days > 0) return t('content.expiration.days', { count: days });
  if (hours > 0) return t('content.expiration.hours', { count: hours });
  return t('content.expiration.minutes', { count: expirationLengthInMinutes });
}

export const availableLanguages = [
  'text', 'javascript', 'typescript', 'tsx', 'jsx', 'python', 'java', 'csharp',
  'php', 'ruby', 'go', 'rust', 'sql', 'html', 'css', 'scss', 'json', 'yaml',
  'xml', 'markdown', 'bash', 'nginx', 'docker', 'c', 'cpp'
];
