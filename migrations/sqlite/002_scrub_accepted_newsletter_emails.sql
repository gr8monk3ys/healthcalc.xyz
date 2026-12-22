-- Provider-accepted newsletter rows no longer keep the subscriber address (the provider holds it).
-- Rows with any other status keep it as the retry copy. Idempotent; run once by hand per store.
UPDATE newsletter_submissions SET email = ''
WHERE email <> '' AND status IN ('subscribed', 'already-subscribed');
