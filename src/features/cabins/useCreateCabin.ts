import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FieldValues } from 'react-hook-form';
import toast from 'react-hot-toast';
import { createEditCabin } from '../../services/apiCabins';

export function useCreateCabin() {
  const queryClient = useQueryClient();

  const { mutate: createCabin, isLoading: isCreating } = useMutation({
    mutationFn: (newCabin: FieldValues) => createEditCabin(newCabin),
    onSuccess: () => {
      toast.success('New cabin successfully created');

      queryClient.invalidateQueries({ queryKey: ['cabins'] });
    },
    onError: (err) => toast.error((err as Error).message),
  });

  return { isCreating, createCabin };
}
