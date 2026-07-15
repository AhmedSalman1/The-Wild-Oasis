import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBooking } from '../../services/apiBookings';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

type CheckinParams = {
  bookingId: number;
  breakfast:
    | {
        hasBreakfast: boolean;
        totalPrice: number;
        extrasPrice: number;
      }
    | object;
};

export function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: checkin, isLoading: isCheckingIn } = useMutation({
    mutationFn: ({ bookingId, breakfast }: CheckinParams) =>
      updateBooking(bookingId, {
        status: 'checked-in',
        isPaid: true,
        ...breakfast,
      }),
    onSuccess: async (data) => {
      toast.success(`Booking #${data.id} successfully checked in`);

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

      navigate(`/`);
    },

    onError: () => toast.error('There was an error while checking in'),
  });

  return { checkin, isCheckingIn };
}
