import type { BookingStatus } from './booking.types';
import type { TagType } from '../../ui/Tag';

export const statusToTagName: Record<BookingStatus, TagType> = {
  unconfirmed: 'blue',
  'checked-in': 'green',
  'checked-out': 'silver',
};
