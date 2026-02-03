/*
  # Add Recommended War Tactic Field to Learners Table

  1. Modified Tables
    - `learners` table
      - Add `recommended_war_tactic` (text, optional) - Strategic war tactic recommended based on audit score
      
  2. Notes
    - Tactic values can be: 'The Expansion Tactic', 'The Network Leverage Tactic', 'The C-Suite Warfare Tactic'
    - Nullable to support existing records
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'learners' AND column_name = 'recommended_war_tactic'
  ) THEN
    ALTER TABLE learners ADD COLUMN recommended_war_tactic text;
  END IF;
END $$;