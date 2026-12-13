-- Synthetic fixture only. Run against a disposable database.
DO $$
BEGIN
    IF has_table_privilege('anon', 'public.authority_documents', 'SELECT')
       OR has_table_privilege('authenticated', 'public.authority_documents', 'SELECT')
       OR has_table_privilege('anon', 'public.authority_documents', 'INSERT')
       OR has_table_privilege('authenticated', 'public.authority_documents', 'UPDATE')
       OR has_table_privilege('service_role', 'public.authority_documents', 'DELETE')
       OR NOT has_table_privilege('service_role', 'public.authority_documents', 'SELECT')
       OR NOT has_table_privilege('service_role', 'public.authority_documents', 'INSERT')
       OR NOT has_table_privilege('service_role', 'public.authority_documents', 'UPDATE')
       OR NOT (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.authority_documents'::regclass)
    THEN RAISE EXCEPTION 'authority document access boundary failed';
    END IF;
END $$;
BEGIN;
SET LOCAL ROLE service_role;
INSERT INTO public.authority_documents (document_id, document) VALUES
    ('drafts.fixture', '{"_id":"drafts.fixture","_type":"post","title":"Draft fixture","body":[{"_type":"block","children":[]}]}'),
    ('fixture', '{"_id":"fixture","_type":"post","title":"Published fixture","slug":{"current":"fixture"}}'),
    ('evidence-fixture', '{"_id":"evidence-fixture","_type":"portfolioEvidenceCandidate","status":"pending_review","eventJson":"{}"}');
INSERT INTO public.authority_documents (document_id, document)
VALUES ('evidence-fixture', '{"_id":"evidence-fixture","_type":"portfolioEvidenceCandidate","status":"changed"}')
ON CONFLICT (document_id) DO NOTHING;
DO $$
BEGIN
    IF (SELECT count(*) FROM public.authority_documents) <> 3
       OR (SELECT document->>'status' FROM public.authority_documents WHERE document_id='evidence-fixture') <> 'pending_review'
       OR (SELECT document#>>'{slug,current}' FROM public.authority_documents WHERE document_id='fixture') <> 'fixture'
       OR (SELECT jsonb_array_length(document->'body') FROM public.authority_documents WHERE document_id='drafts.fixture') <> 1
    THEN RAISE EXCEPTION 'document preservation failed';
    END IF;
    BEGIN
        INSERT INTO public.authority_documents(document_id,document) VALUES ('wrong', '{"_id":"other","_type":"post"}');
        RAISE EXCEPTION 'mismatched identity accepted';
    EXCEPTION WHEN check_violation THEN NULL;
    END;
END $$;
ROLLBACK;
