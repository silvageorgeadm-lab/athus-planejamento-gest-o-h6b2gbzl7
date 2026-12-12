-- Fecha funções SECURITY DEFINER que não precisam ser chamadas pela API (apontado pelo advisor do Supabase).
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
