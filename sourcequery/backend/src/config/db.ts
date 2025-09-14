import { supabase } from '../lib/supabase';

async function main() {
  // Insert
  const { data, error } = await supabase
    .from('users')
    .insert([{ username: 'sujal', email: 'sujal@test.com' }]);

  if (error) {
    console.error('Insert error:', error);
  } else {
    console.log('Inserted:', data);
  }

  // Select
  const { data: users, error: selectError } = await supabase
    .from('users')
    .select('*');

  if (selectError) {
    console.error('Select error:', selectError);
  } else {
    console.log('Users:', users);
  }
}

main();
