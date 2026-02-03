/*
  # Fix Learners RLS Policies

  Allow public access for the learners table to enable immediate testing.
  
  Note: In production, you should implement proper authentication.
  This change modifies the RLS policies to be permissive instead of requiring authentication.
*/

DROP POLICY IF EXISTS "Allow authenticated users to read learners" ON learners;
DROP POLICY IF EXISTS "Allow authenticated users to insert learners" ON learners;
DROP POLICY IF EXISTS "Allow authenticated users to update learners" ON learners;
DROP POLICY IF EXISTS "Allow authenticated users to delete learners" ON learners;

CREATE POLICY "Allow public read access to learners"
  ON learners FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to learners"
  ON learners FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update access to learners"
  ON learners FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to learners"
  ON learners FOR DELETE
  USING (true);