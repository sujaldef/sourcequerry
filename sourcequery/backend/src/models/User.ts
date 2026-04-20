import { SupabaseClient } from '@supabase/supabase-js';

export interface IUser {
  id: string;
  email: string;
  name: string;
  persona?: 'student' | 'professional' | 'clinical';
  createdAt: Date;
}

export async function createUserProfile(supabase: SupabaseClient, userId: string, data: Pick<IUser, 'email' | 'name' | 'persona'>): Promise<IUser> {
  const { data: user, error } = await supabase
    .from('users')
    .upsert(
      {
        id: userId,
        email: data.email,
        name: data.name,
        persona: data.persona,
        created_at: new Date().toISOString(), // Ensure created_at is set or updated
      },
      {
        onConflict: 'id', // Use id as the conflict key
        ignoreDuplicates: false, // Update existing record
      }
    )
    .select()
    .single();

  if (error) throw error;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    persona: user.persona,
    createdAt: new Date(user.created_at),
  };
}

export async function getUser(supabase: SupabaseClient, userId: string): Promise<IUser> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return {
    id: data.id,
    email: data.email,
    name: data.name,
    persona: data.persona,
    createdAt: new Date(data.created_at),
  };
}