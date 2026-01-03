import { Timestamp } from 'firebase/firestore';
import { formatDistanceToNow } from 'date-fns';

/**
 * Format a timestamp into a relative time string (e.g., "2 hours ago")
 */
export function formatTimestamp(timestamp: Timestamp | Date | string | null | undefined): string {
  if (!timestamp) return 'Never';
  
  try {
    if (timestamp instanceof Timestamp) {
      return formatDistanceToNow(timestamp.toDate(), { addSuffix: true });
    }
    
    if (timestamp instanceof Date) {
      return formatDistanceToNow(timestamp, { addSuffix: true });
    }
    
    // Si c'est une chaîne ISO, on la convertit en Date
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  } catch (error) {
    console.error('Error formatting timestamp:', error);
    return 'Invalid date';
  }
}
