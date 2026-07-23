import { defineRailway, project, service, database } from "railway/iac";

export default defineRailway(() => {
  const mysql = database("mysql", {
    plugin: "mysql",
  });

  const backend = service("backend", {
    source: {
      service: "backend",
      rootDirectory: "backend",
      build: "npm install && npx prisma generate && npm run build",
      start: "npx prisma migrate deploy && node dist/server.js",
    },
    env: {
      NODE_ENV: "production",
      DATABASE_URL: mysql.url,
      JWT_SECRET: "super_secret_jwt_key_koncepthive_2026",
      JWT_REFRESH_SECRET: "super_secret_jwt_refresh_key_koncepthive_2026",
      JWT_EXPIRES_IN: "1h",
      JWT_REFRESH_EXPIRES_IN: "7d",
      PORT: "5000",
    },
  });

  return project("TaskFlow Pro", {
    resources: [mysql, backend],
  });
});
