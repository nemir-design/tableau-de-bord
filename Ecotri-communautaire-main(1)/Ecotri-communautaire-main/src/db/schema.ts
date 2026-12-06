import { pgTable, serial, text, timestamp, integer, doublePrecision } from 'drizzle-orm/pg-core';

// Define the 'users' table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID or generated ID
  name: text('name'),
  email: text('email'),
  phone: text('phone'),
  role: text('role'), // 'menage' | 'commerce' | 'organisation'
  commune: text('commune'),
  quartier: text('quartier'),
  address_detail: text('address_detail'),
  landmark: text('landmark'),
  family_name: text('family_name'),
  chief_name: text('chief_name'),
  member_count: integer('member_count'),
  household_id: text('household_id'),
  activity_type: text('activity_type'),
  company_name: text('company_name'),
  company_type: text('company_type'),
  created_at: timestamp('created_at').defaultNow(),
});

// Define the 'reports' table
export const reports = pgTable('reports', {
  id: serial('id').primaryKey(),
  type: text('type').notNull(),
  description: text('description').notNull(),
  photo: text('photo'),
  lat: doublePrecision('lat').notNull(),
  lng: doublePrecision('lng').notNull(),
  status: text('status').notNull().default('PENDING'), // 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED'
  impact_score: integer('impact_score').default(15),
  assigned_collector: text('assigned_collector'),
  created_at: timestamp('created_at').defaultNow(),
});

// Define the 'app_logs' table for developer audit
export const appLogs = pgTable('app_logs', {
  id: serial('id').primaryKey(),
  type: text('type').notNull(), // 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' | 'REDIS' | 'ONESIGNAL' | 'DASHBOARD_SYNC'
  message: text('message').notNull(),
  duration_ms: integer('duration_ms'),
  created_at: timestamp('created_at').defaultNow(),
});
