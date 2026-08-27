/*
# Create booking_requests table (single-tenant, no auth)

1. New Tables
- `booking_requests`
  - `id` (uuid, primary key)
  - `name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's email
  - `phone` (text, not null) — visitor's phone number
  - `service` (text, not null) — requested service name
  - `preferred_date` (date, nullable) — preferred appointment date
  - `preferred_time` (text, nullable) — preferred time window
  - `message` (text, nullable) — optional notes from the visitor
  - `status` (text, default 'pending') — booking status (pending/confirmed/cancelled)
  - `created_at` (timestamptz, default now()) — submission timestamp
2. Security
- Enable RLS on `booking_requests`.
- Allow anon + authenticated INSERT so visitors can submit booking requests without signing in.
- No SELECT/UPDATE/DELETE for anon — only the salon owner (via service role / dashboard) reads and manages requests.
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  preferred_date date,
  preferred_time text,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_bookings" ON booking_requests;
CREATE POLICY "anon_insert_bookings"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
