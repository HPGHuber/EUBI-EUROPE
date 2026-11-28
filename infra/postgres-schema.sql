CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE benefit_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_ref TEXT NOT NULL,
  country_code CHAR(2) NOT NULL,
  program_code TEXT NOT NULL,
  policy_version TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('DRAFT','SUBMITTED','UNDER_REVIEW','APPROVED','REJECTED','APPEALED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE benefit_decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID NOT NULL REFERENCES benefit_cases(id),
  decision TEXT NOT NULL,
  legal_basis_ref TEXT NOT NULL,
  reason_codes JSONB NOT NULL DEFAULT '[]'::jsonb,
  decided_by TEXT NOT NULL,
  decided_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payout_intents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  decision_id UUID NOT NULL REFERENCES benefit_decisions(id),
  beneficiary_ref TEXT NOT NULL,
  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),
  currency CHAR(3) NOT NULL CHECK (currency = 'EUR'),
  rail TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('DRAFT','AUTHORIZED','SUBMITTED','ACCEPTED','SETTLED','REJECTED','RETURNED','CANCELLED','FAILED')),
  idempotency_key TEXT NOT NULL UNIQUE,
  provider_reference TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_ref TEXT NOT NULL,
  action TEXT NOT NULL,
  object_type TEXT NOT NULL,
  object_ref TEXT NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  correlation_id TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX idx_benefit_cases_subject ON benefit_cases(subject_ref);
CREATE INDEX idx_payout_intents_status ON payout_intents(status);
CREATE INDEX idx_audit_events_object ON audit_events(object_type, object_ref);
