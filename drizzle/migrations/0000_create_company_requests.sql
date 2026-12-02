CREATE TABLE public.company_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 company_name text NOT NULL CHECK (char_length(company_name) BETWEEN 1 AND 150),
 contact_name text NOT NULL CHECK (char_length(contact_name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) <= 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 30),
 message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.company_requests TO service_role;
ALTER TABLE public.company_requests ENABLE ROW LEVEL SECURITY;