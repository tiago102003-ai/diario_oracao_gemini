-- Initial schema for Christian confessional multi-platform ecosystem
-- Supabase / PostgreSQL
-- RLS: deny-by-default; owner-scoped policies

-- Extensions (Supabase provides uuid-ossp by default)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- FUNCTIONS
-- =============================================================================

CREATE OR REPLACE FUNCTION fn_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================================
-- TABLES
-- =============================================================================

CREATE TABLE tb_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  timezone text NOT NULL DEFAULT 'UTC',
  subscription_status text NOT NULL DEFAULT 'free'
    CHECK (subscription_status IN ('free', 'active', 'canceled', 'past_due')),
  subscription_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tb_prayers_core (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES tb_users(id) ON DELETE CASCADE,
  title text NOT NULL,
  outcome text CHECK (outcome IN ('deserto', 'oracao_atendida', 'porta_fechada')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tb_prayer_sub_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  prayer_id uuid NOT NULL REFERENCES tb_prayers_core(id) ON DELETE CASCADE,
  event_date date NOT NULL,
  content text NOT NULL,
  media_urls text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tb_crisis_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES tb_users(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT chk_resolved_after_created CHECK (resolved_at IS NULL OR resolved_at >= created_at)
);

CREATE TABLE tb_fasting_cycles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES tb_users(id) ON DELETE CASCADE,
  prayer_id uuid REFERENCES tb_prayers_core(id) ON DELETE SET NULL,
  thematic_type text NOT NULL,
  started_at timestamptz NOT NULL,
  duration_hours integer NOT NULL CHECK (duration_hours >= 4 AND duration_hours <= 744),
  timezone text NOT NULL DEFAULT 'UTC',
  notification_windows jsonb,
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'completed', 'abandoned')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tb_temptation_triggers_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES tb_users(id) ON DELETE CASCADE,
  trigger_type text NOT NULL,
  pattern_description text,
  typical_times jsonb,
  timezone text NOT NULL DEFAULT 'UTC',
  sos_devotional_ids uuid[],
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tb_prayer_board_nodes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES tb_users(id) ON DELETE CASCADE,
  title text NOT NULL,
  theological_justification text NOT NULL CHECK (char_length(theological_justification) >= 10),
  image_url text,
  position_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- =============================================================================
-- TRIGGERS
-- =============================================================================

CREATE TRIGGER tr_users_updated
  BEFORE UPDATE ON tb_users
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();

CREATE TRIGGER tr_prayers_updated
  BEFORE UPDATE ON tb_prayers_core
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();

CREATE TRIGGER tr_sub_events_updated
  BEFORE UPDATE ON tb_prayer_sub_events
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();

CREATE TRIGGER tr_crisis_updated
  BEFORE UPDATE ON tb_crisis_entries
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();

CREATE TRIGGER tr_fasting_updated
  BEFORE UPDATE ON tb_fasting_cycles
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();

CREATE TRIGGER tr_temptation_updated
  BEFORE UPDATE ON tb_temptation_triggers_logs
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();

CREATE TRIGGER tr_board_updated
  BEFORE UPDATE ON tb_prayer_board_nodes
  FOR EACH ROW EXECUTE FUNCTION fn_updated_at();
