import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FieldValues } from 'react-hook-form';
import toast from 'react-hot-toast';
import { createEditCabin } from '../../services/apiCabins';

export function useEditCabin() {
  const queryClient = useQueryClient();

  const { mutate: editCabin, isLoading: isEditing } = useMutation({
    mutationFn: ({ newCabin, id }: { newCabin: FieldValues; id: number }) =>
      createEditCabin(newCabin, id),
    onSuccess: () => {
      toast.success('Cabin successfully edited');

      queryClient.invalidateQueries({ queryKey: ['cabins'] });
    },
    onError: (err) => toast.error((err as Error).message),
  });

  return { isEditing, editCabin };
}
