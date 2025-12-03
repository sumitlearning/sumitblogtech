/*
# Remove Temporary Migration Policies

## Overview
Remove the temporary policies that allowed anonymous inserts during migration.

## Security
Restores proper security by removing anon insert permissions.
*/

-- Remove temporary migration policies
DROP POLICY IF EXISTS "Allow anon insert for migration" ON articles;
DROP POLICY IF EXISTS "Allow anon insert categories for migration" ON categories;