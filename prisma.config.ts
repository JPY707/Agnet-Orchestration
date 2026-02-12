import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // ✅ 런타임/배포/서버리스(예: Vercel) 기준: Session Pooler URL 권장
    url: env("DATABASE_URL"),

    // (선택) shadow database가 필요한 워크플로우가 생기면 그때만 추가
    // shadowDatabaseUrl: env("SHADOW_DATABASE_URL"),
  },
});
