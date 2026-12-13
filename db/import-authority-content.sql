-- Run psql from the directory containing a complete Sanity data.ndjson export.
-- Use only the confirmed isolated Authority Engine destination.
-- Document import only: asset binaries and live cutover are separate.
\set ON_ERROR_STOP on
\set VERBOSITY terse
BEGIN;
LOCK TABLE public.authority_documents IN SHARE ROW EXCLUSIVE MODE;
CREATE TEMP TABLE authority_import_documents (document jsonb NOT NULL) ON COMMIT DROP;
-- NDJSON cannot contain unescaped ASCII control characters inside a JSON value.
-- CSV mode preserves JSON backslashes; use non-JSON control delimiters.
\copy authority_import_documents(document) FROM 'data.ndjson' WITH (FORMAT csv, DELIMITER E'\x01', QUOTE E'\x02', ESCAPE E'\x02')
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM authority_import_documents) THEN
        RAISE EXCEPTION 'Empty source export';
    END IF;
    IF EXISTS (
        SELECT 1 FROM authority_import_documents
        WHERE jsonb_typeof(document) IS DISTINCT FROM 'object'
           OR jsonb_typeof(document->'_id') IS DISTINCT FROM 'string'
           OR length(document->>'_id') NOT BETWEEN 1 AND 256
           OR jsonb_typeof(document->'_type') IS DISTINCT FROM 'string'
           OR length(document->>'_type') = 0
    ) THEN RAISE EXCEPTION 'Invalid document identity or type'; END IF;
    IF EXISTS (
        SELECT document->>'_id' FROM authority_import_documents
        GROUP BY document->>'_id' HAVING count(*) > 1
    ) THEN RAISE EXCEPTION 'Duplicate source identity'; END IF;
    IF EXISTS (
        SELECT 1 FROM public.authority_documents d
        LEFT JOIN authority_import_documents s ON s.document->>'_id' = d.document_id
        WHERE s.document IS NULL OR s.document IS DISTINCT FROM d.document
    ) THEN RAISE EXCEPTION 'Destination contains unmatched or changed records'; END IF;
END $$;
INSERT INTO public.authority_documents(document_id, document)
SELECT document->>'_id', document FROM authority_import_documents
ON CONFLICT (document_id) DO NOTHING;
DO $$
BEGIN
    IF (SELECT count(*) FROM authority_import_documents) <>
       (SELECT count(*) FROM public.authority_documents)
       OR EXISTS (
           SELECT 1 FROM authority_import_documents s
           LEFT JOIN public.authority_documents d ON d.document_id = s.document->>'_id'
           WHERE d.document IS DISTINCT FROM s.document
       )
    THEN RAISE EXCEPTION 'Document parity failed'; END IF;
END $$;
-- Report counts, not the contents or IDs of private records.
SELECT count(*) AS verified_documents FROM authority_import_documents;
COMMIT;
