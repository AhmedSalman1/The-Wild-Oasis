import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBooking } from '../../services/apiBookings';
import toast from 'react-hot-toast';

export function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkout, isLoading: isCheckingOut } = useMutation({
    mutationFn: (bookingId: number) =>
      updateBooking(bookingId, {
        status: 'checked-out',
      }),

    onSuccess: async (data) => {
      toast.success(`Booking ${data.id} successfully checked out`);

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['bookings'],
          refetchType: 'active',
        }),
        queryClient.invalidateQueries({
          queryKey: ['stays'],
          refetchType: 'active',
        }),
        queryClient.invalidateQueries({
          queryKey: ['today-activity'],
          refetchType: 'active',
        }),
      ]);
    },

    onError: () => toast.error('There was an error while checking out'),
  });

  return { checkout, isCheckingOut };
}
