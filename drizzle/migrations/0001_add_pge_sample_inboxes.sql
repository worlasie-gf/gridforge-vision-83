CREATE TABLE public.pge_authorizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code_encrypted text NOT NULL,
  code_digest text NOT NULL UNIQUE,
  scope text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pending_token',
  verification_status text NOT NULL DEFAULT 'unverified',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.pge_authorizations TO authenticated;
GRANT ALL ON public.pge_authorizations TO service_role;
ALTER TABLE public.pge_authorizations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read sample authorizations" ON public.pge_authorizations FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
COMMENT ON TABLE public.pge_authorizations IS 'Sample inbox only. Codes are encrypted and unverified; no token exchange or importing is enabled.';
CREATE TABLE public.pge_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  raw_body text NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'received',
  verification_status text NOT NULL DEFAULT 'unverified'
);
GRANT SELECT ON public.pge_notifications TO authenticated;
GRANT ALL ON public.pge_notifications TO service_role;
ALTER TABLE public.pge_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read sample notifications" ON public.pge_notifications FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX pge_notifications_received_at_idx ON public.pge_notifications (received_at DESC);
COMMENT ON TABLE public.pge_notifications IS 'Unverified sample XML inbox, not trusted PG&E events. Never used for authorization or utility sync.';
CREATE FUNCTION public.limit_pge_sample_inbox() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  PERFORM pg_advisory_xact_lock(918271);
  IF (SELECT count(*) FROM public.pge_notifications WHERE received_at > now() - interval '1 minute') >= 30 THEN
    RAISE EXCEPTION 'Sample inbox rate limit' USING ERRCODE = 'P0001';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.limit_pge_sample_inbox() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.limit_pge_sample_inbox() TO service_role;
CREATE TRIGGER limit_pge_notifications BEFORE INSERT ON public.pge_notifications FOR EACH ROW EXECUTE FUNCTION public.limit_pge_sample_inbox();