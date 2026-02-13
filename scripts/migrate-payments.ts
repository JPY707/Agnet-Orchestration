import { PrismaClient } from '@prisma/client'
import path from 'path'
import dotenv from 'dotenv'

// Load .env.local explicitly
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL, // Session Pooler via env
})

async function main() {
  console.log('Migrating Payment table via Session Pooler...')
  try {
    // Create table
    await prisma.$executeRawUnsafe(`
            CREATE TABLE IF NOT EXISTS "Payment" (
                "id" TEXT NOT NULL,
                "orderId" TEXT NOT NULL,
                "payerEmail" TEXT,
                "amount" TEXT NOT NULL,
                "currency" TEXT NOT NULL DEFAULT 'USD',
                "status" TEXT NOT NULL DEFAULT 'PENDING',
                "plan" TEXT NOT NULL,
                "details" JSONB,
                "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updatedAt" TIMESTAMP(3) NOT NULL,

                CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
            );
        `)
    console.log('✅ Created table "Payment"')

    // Create unique index
    await prisma.$executeRawUnsafe(`
            CREATE UNIQUE INDEX IF NOT EXISTS "Payment_orderId_key" ON "Payment"("orderId");
        `)
    console.log('✅ Created index "Payment_orderId_key"')

  } catch (e) {
    console.error('❌ Migration failed:', e)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
