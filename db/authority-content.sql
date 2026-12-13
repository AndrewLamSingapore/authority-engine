-- Candidate storage contract for an isolated Authority Engine PostgreSQL project.
-- Apply only after the destination and complete Sanity export are verified.
BEGIN;
CREATE TABLE public.authority_documents (
    document_id text PRIMARY KEY CHECK (length(document_id) BETWEEN 1 AND 256),
    document jsonb NOT NULL CHECK (
        jsonb_typeof(document) = 'object'
        AND document ? '_id'
        AND jsonb_typeof(document->'_id') = 'string'
        AND document->>'_id' = document_id
        AND document ? '_type'
        AND jsonb_typeof(document->'_type') = 'string'
        AND length(document->>'_type') > 0
    ),
    row_version bigint NOT NULL DEFAULT 1 CHECK (row_version > 0)
);
ALTER TABLE public.authority_documents ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.authority_documents FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON public.authority_documents TO service_role;
COMMIT;
