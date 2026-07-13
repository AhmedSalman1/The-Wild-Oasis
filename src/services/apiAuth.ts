import supabase, { supabaseUrl } from './supabase';

type LoginData = {
  email: string;
  password: string;
};

type SignUpData = {
  fullName: string;
  email: string;
  password: string;
};

type UpdateUserData = {
  fullName?: string;
  password?: string;
  avatar?: File | null;
};

export async function signUp({ fullName, email, password }: SignUpData) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: '',
      },
    },
  });

  if (error) throw new Error(error.message);

  return data;
}

export async function login({ email, password }: LoginData) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();

  if (!session.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  return data?.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut({ scope: 'local' });

  if (error) throw new Error(error.message);
}

type UpdateUserPayload = {
  password?: string;
  data?: {
    fullName?: string;
  };
};

export async function updateCurrentUser({
  fullName,
  avatar,
  password,
}: UpdateUserData) {
  // 1. Update password or fullName
  const updateData: UpdateUserPayload = {};
  if (password) updateData.password = password;
  if (fullName) updateData.data = { fullName };

  const { data, error } = await supabase.auth.updateUser(updateData);

  if (error) throw new Error(error.message);
  if (!avatar) return data;

  // 2. Upload the avatar image
  const fileName = `avatar-${data.user.id}-${Math.random()}.jpg`;

  const { error: storageError } = await supabase.storage
    .from('avatars')
    .upload(fileName, avatar);
  if (storageError) throw new Error(storageError.message);

  // 3. Update the avatar in the user
  const { data: updatedUser, error: updateError } =
    await supabase.auth.updateUser({
      data: {
        avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
      },
    });

  if (updateError) throw new Error(updateError.message);

  return updatedUser;
}
