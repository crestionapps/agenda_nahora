// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// 1. Tenta ler do .env.local, se não conseguir, usa as tuas chaves diretas corrigidas (sem o https duplicado)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jwlcqnjdxvxbjendnsje.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3bGNxbmpkeHZ4YmplbmRuc2plIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4NTM0MDMsImV4cCI6MjA5NjQyOTQwM30.Zs77k9FARbzfKUP81saG9QTKkrQLmf7iqRIcDQfMNK4';

// 2. Cria o cliente sem o risco de passar valores vazios
export const supabase = createClient(supabaseUrl, supabaseAnonKey);