-- Indexes for query performance
-- Aligned with owner+status, chronology, and schedule windows

CREATE INDEX idx_prayers_user_created
  ON tb_prayers_core (user_id, created_at DESC);

CREATE INDEX idx_prayers_user_outcome
  ON tb_prayers_core (user_id, outcome)
  WHERE outcome IS NOT NULL;

CREATE INDEX idx_sub_events_prayer_date
  ON tb_prayer_sub_events (prayer_id, event_date DESC);

CREATE INDEX idx_crisis_user_resolved
  ON tb_crisis_entries (user_id, resolved_at)
  WHERE resolved_at IS NULL;

CREATE INDEX idx_fasting_user_status
  ON tb_fasting_cycles (user_id, status);

CREATE INDEX idx_fasting_started
  ON tb_fasting_cycles (started_at)
  WHERE status = 'active';

CREATE INDEX idx_temptation_user_active
  ON tb_temptation_triggers_logs (user_id, is_active)
  WHERE is_active = true;

CREATE INDEX idx_board_user_order
  ON tb_prayer_board_nodes (user_id, position_order);
