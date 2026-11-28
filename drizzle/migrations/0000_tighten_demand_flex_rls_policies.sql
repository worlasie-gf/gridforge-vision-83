DROP POLICY IF EXISTS "Anyone can submit contact information" ON public.demand_flex_contacts;

CREATE POLICY "Anyone can submit validated contact information"
ON public.demand_flex_contacts
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 200
  AND char_length(btrim(email)) BETWEEN 3 AND 320
  AND btrim(email) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
);

DROP POLICY IF EXISTS "Anyone can submit an anonymous response" ON public.demand_flex_responses;

CREATE POLICY "Anyone can submit a validated anonymous response"
ON public.demand_flex_responses
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(zip_code)) BETWEEN 3 AND 20
  AND btrim(zip_code) ~ '^[A-Za-z0-9][A-Za-z0-9 -]{1,18}[A-Za-z0-9]$'
  AND (
    electricity_provider IS NULL
    OR char_length(btrim(electricity_provider)) BETWEEN 1 AND 200
  )
  AND (
    respondent_type IS NULL
    OR respondent_type IN (
      'Homeowner / resident',
      'Renter',
      'Building owner or manager',
      'Business / commercial',
      'Industrial',
      'Other'
    )
  )
  AND coalesce(array_length(resources, 1), 0) <= 9
  AND resources <@ ARRAY[
    'EV / EV charger',
    'Battery',
    'Smart thermostat',
    'Electric water heater',
    'HVAC / building systems',
    'Solar + storage',
    'Commercial or industrial load',
    'Other',
    'None — I''m interested in demand flexibility but don''t currently own or manage one of these.'
  ]::text[]
  AND (
    current_program_participation IS NULL
    OR current_program_participation IN ('yes', 'no', 'not_sure')
  )
  AND (
    notification_interest IS NULL
    OR notification_interest IN ('yes', 'no', 'maybe_later')
  )
  AND (
    additional_information IS NULL
    OR char_length(additional_information) <= 2000
  )
);

DROP POLICY IF EXISTS "Anyone can submit the demand flexibility form" ON public.demand_flex_submissions;
REVOKE INSERT ON public.demand_flex_submissions FROM anon, authenticated;
COMMENT ON TABLE public.demand_flex_submissions IS 'DEPRECATED: replaced by demand_flex_responses and demand_flex_contacts; public inserts disabled.';