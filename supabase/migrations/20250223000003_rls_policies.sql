-- Row Level Security (RLS) policies
-- Deny-by-default; owner-scoped; no admin access to sensitive columns

ALTER TABLE tb_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tb_prayers_core ENABLE ROW LEVEL SECURITY;
ALTER TABLE tb_prayer_sub_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE tb_crisis_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE tb_fasting_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tb_temptation_triggers_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE tb_prayer_board_nodes ENABLE ROW LEVEL SECURITY;

-- tb_users
CREATE POLICY users_select_own ON tb_users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY users_insert_own ON tb_users
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY users_update_own ON tb_users
  FOR UPDATE USING (auth.uid() = id);

-- tb_prayers_core
CREATE POLICY prayers_select_own ON tb_prayers_core
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY prayers_insert_own ON tb_prayers_core
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY prayers_update_own ON tb_prayers_core
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY prayers_delete_own ON tb_prayers_core
  FOR DELETE USING (auth.uid() = user_id);

-- tb_prayer_sub_events (via prayer ownership)
CREATE POLICY sub_events_select_via_prayer ON tb_prayer_sub_events
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM tb_prayers_core p
      WHERE p.id = prayer_id AND p.user_id = auth.uid()
    )
  );

CREATE POLICY sub_events_insert_via_prayer ON tb_prayer_sub_events
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM tb_prayers_core p
      WHERE p.id = prayer_id AND p.user_id = auth.uid()
    )
  );

CREATE POLICY sub_events_update_via_prayer ON tb_prayer_sub_events
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM tb_prayers_core p
      WHERE p.id = prayer_id AND p.user_id = auth.uid()
    )
  );

CREATE POLICY sub_events_delete_via_prayer ON tb_prayer_sub_events
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM tb_prayers_core p
      WHERE p.id = prayer_id AND p.user_id = auth.uid()
    )
  );

-- tb_crisis_entries
CREATE POLICY crisis_select_own ON tb_crisis_entries
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY crisis_insert_own ON tb_crisis_entries
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY crisis_update_own ON tb_crisis_entries
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY crisis_delete_own ON tb_crisis_entries
  FOR DELETE USING (auth.uid() = user_id);

-- tb_fasting_cycles
CREATE POLICY fasting_select_own ON tb_fasting_cycles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY fasting_insert_own ON tb_fasting_cycles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY fasting_update_own ON tb_fasting_cycles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY fasting_delete_own ON tb_fasting_cycles
  FOR DELETE USING (auth.uid() = user_id);

-- tb_temptation_triggers_logs
CREATE POLICY temptation_select_own ON tb_temptation_triggers_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY temptation_insert_own ON tb_temptation_triggers_logs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY temptation_update_own ON tb_temptation_triggers_logs
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY temptation_delete_own ON tb_temptation_triggers_logs
  FOR DELETE USING (auth.uid() = user_id);

-- tb_prayer_board_nodes
CREATE POLICY board_select_own ON tb_prayer_board_nodes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY board_insert_own ON tb_prayer_board_nodes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY board_update_own ON tb_prayer_board_nodes
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY board_delete_own ON tb_prayer_board_nodes
  FOR DELETE USING (auth.uid() = user_id);
