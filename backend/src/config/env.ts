import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const env = {
  PORT: process.env.PORT || '5000',
  DATABASE_URL: process.env.DATABASE_URL || 'mysql://taskuser:taskpassword@localhost:3306/taskflow_db',
  JWT_SECRET: process.env.JWT_SECRET || 'super_secret_jwt_key_koncepthive_2026',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'super_secret_jwt_refresh_key_koncepthive_2026',
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_EXPIRES_IN: '1h',
  JWT_REFRESH_EXPIRES_IN: '7d',
};
