import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://klvtpzorxbfwzpgkdagp.supabase.co';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtsdnRwem9yeGJmd3pwZ2tkYWdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA1ODA3OTEsImV4cCI6MjA1NjE1Njc5MX0.TqEo9PJyycB3nRP_KJqw7PZ2lL11rWrCBtGJnHgvd14';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
