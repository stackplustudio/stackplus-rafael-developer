import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const prismaClientSingleton = () => {
  // Menggunakan driver asli PG untuk koneksi yang stabil
  const connectionString = process.env.DATABASE_URL
  
  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  
  // Konstruktor Prisma 7+ mewajibkan adapter ini
  return new PrismaClient({ adapter })
}

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma