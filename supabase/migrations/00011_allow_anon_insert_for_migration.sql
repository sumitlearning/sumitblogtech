/*
# Temporary Policy for Data Migration

## Overview
Temporarily allow anonymous inserts for initial data migration.
This policy should be removed after migration is complete.

## Security Note
This is ONLY for initial setup. Remove this policy in production.
*/

-- Temporarily allow anon to insert articles for migration
CREATE POLICY "Allow anon insert for migration" ON articles
  FOR INSERT TO anon
  WITH CHECK (true);

-- Temporarily allow anon to insert categories for migration
CREATE POLICY "Allow anon insert categories for migration" ON categories
  FOR INSERT TO anon
  WITH CHECK (true);