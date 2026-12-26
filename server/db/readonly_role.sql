-- Run once as the database owner, after `npm run ingest`.
-- The deployed API should connect as this role, because the AI writes its own SQL.
-- Replace the password before running, and never commit the real one.
CREATE ROLE erp_reader LOGIN PASSWORD 'CHANGE_ME';
GRANT USAGE ON SCHEMA public TO erp_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO erp_reader;
ALTER ROLE erp_reader SET default_transaction_read_only = on;
ALTER ROLE erp_reader SET statement_timeout = '10s';
