/**
 * Database types aligned with Supabase schema.
 * Generated from docs/ARCHITECTURE_FOUNDATION.xml
 */

export type SubscriptionStatus = 'free' | 'active' | 'canceled' | 'past_due';

export type PrayerOutcome = 'deserto' | 'oracao_atendida' | 'porta_fechada';

export type FastingStatus = 'active' | 'completed' | 'abandoned';

export interface DbUser {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  timezone: string;
  subscription_status: SubscriptionStatus;
  subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbPrayerCore {
  id: string;
  user_id: string;
  title: string;
  outcome: PrayerOutcome | null;
  created_at: string;
  updated_at: string;
}

export interface DbPrayerSubEvent {
  id: string;
  prayer_id: string;
  event_date: string;
  content: string;
  media_urls: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface DbCrisisEntry {
  id: string;
  user_id: string;
  title: string;
  content: string;
  created_at: string;
  resolved_at: string | null;
  updated_at: string;
}

export interface DbFastingCycle {
  id: string;
  user_id: string;
  prayer_id: string | null;
  thematic_type: string;
  started_at: string;
  duration_hours: number;
  timezone: string;
  notification_windows: unknown;
  status: FastingStatus;
  created_at: string;
  updated_at: string;
}

export interface DbTemptationTriggerLog {
  id: string;
  user_id: string;
  trigger_type: string;
  pattern_description: string | null;
  typical_times: unknown;
  timezone: string;
  sos_devotional_ids: string[] | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DbPrayerBoardNode {
  id: string;
  user_id: string;
  title: string;
  theological_justification: string;
  image_url: string | null;
  position_order: number;
  created_at: string;
  updated_at: string;
}
