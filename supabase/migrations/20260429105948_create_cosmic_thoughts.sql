/*
  # Cosmic Thoughts Table

  1. New Tables
    - `cosmic_thoughts`
      - `id` (uuid, primary key)
      - `author` (text) - Display name of the author
      - `thought` (text) - Reflection on space and time
      - `coordinate` (text) - A symbolic spacetime coordinate
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `cosmic_thoughts`
    - Allow anyone (including anonymous) to read
    - Allow anyone to insert their own thought
*/

CREATE TABLE IF NOT EXISTS cosmic_thoughts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL DEFAULT 'Wanderer',
  thought text NOT NULL DEFAULT '',
  coordinate text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cosmic_thoughts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read cosmic thoughts"
  ON cosmic_thoughts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can post a cosmic thought"
  ON cosmic_thoughts FOR INSERT
  TO anon, authenticated
  WITH CHECK (length(thought) > 0 AND length(thought) <= 280);
