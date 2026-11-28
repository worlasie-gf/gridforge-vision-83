REVOKE ALL ON TABLE public.pge_authorizations, public.pge_notifications FROM anon, authenticated;
GRANT SELECT ON TABLE public.pge_authorizations, public.pge_notifications TO authenticated;
GRANT ALL ON TABLE public.pge_authorizations, public.pge_notifications TO service_role;