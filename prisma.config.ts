import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // ✅ 런타임(배포/서버리스)용: Session Pooler URL
    url: env("DATABASE_URL"),

    // ✅ 마이그레이션/관리용: Direct connection URL
    directUrl: env("DIRECT_URL"),
  },
});
