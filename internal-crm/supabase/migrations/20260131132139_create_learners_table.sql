/*
  # Iron Lady Breakthrough CRM - Learners Table

  1. New Tables
    - `learners`
      - `id` (uuid, primary key) - Unique identifier for each learner
      - `name` (text, required) - Learner's full name
      - `program` (text, required) - Program enrollment: Leadership Essentials, 100 Board Members, or MBW
      - `bhag` (text, required) - Big Hairy Audacious Goal
      - `audit_score` (integer, default 0) - AI audit score from 1-10
      - `status` (text, default 'Active') - Current status: Active, Breakthrough, or Stuck
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `learners` table
    - Add policy for authenticated users to read all learner records
    - Add policy for authenticated users to insert new learner records
    - Add policy for authenticated users to update learner records
    - Add policy for authenticated users to delete learner records

  3. Notes
    - The audit_score represents the ambition level of the B-HAG (1-10 scale)
    - Status values: 'Active', 'Breakthrough', 'Stuck'
    - Program values: 'Leadership Essentials', '100 Board Members', 'MBW'
*/

CREATE TABLE IF NOT EXISTS learners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  program text NOT NULL CHECK (program IN ('Leadership Essentials', '100 Board Members', 'MBW')),
  bhag text NOT NULL,
  audit_score integer DEFAULT 0 CHECK (audit_score >= 0 AND audit_score <= 10),
  status text DEFAULT 'Active' CHECK (status IN ('Active', 'Breakthrough', 'Stuck')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE learners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to read learners"
  ON learners FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert learners"
  ON learners FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update learners"
  ON learners FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete learners"
  ON learners FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_learners_status ON learners(status);
CREATE INDEX IF NOT EXISTS idx_learners_program ON learners(program);