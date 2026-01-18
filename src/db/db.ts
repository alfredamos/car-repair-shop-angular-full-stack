import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client';
import dotenv from "dotenv";

dotenv.config({override: true,quiet: true});

function adapterParameters(){
    return {
        user: process.env['USER'],
        password: process.env['PASSWORD'],
        host: process.env['HOST'],
        port: process.env['MYSQL_PORT'],
        database: process.env['DATABASE'],
        connectionLimit: parseInt(process.env['CONNECTION_LIMIT'] as string),
        connectTimeout: parseInt(process.env['CONNECT_TIMEOUT'] as string),
        idleTimeout: parseInt(process.env['IDLE_TIMEOUT'] as string),

    }
}

const parameters = adapterParameters();

const adapter = new PrismaMariaDb({
    host: parameters.host,
    user: parameters.user,
    password: parameters.password,
    database: parameters.database,
    connectionLimit: parameters.connectionLimit,
    bigIntAsNumber: true,
    trace: true

});


const prismaClientSingleton = () => {
  // Pass the adapter to the PrismaClient constructor if needed for Prisma 7+
  return new PrismaClient({
    adapter: adapter,
    log: ['query']

  });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

if (process.env['NODE_ENV'] !== "production") globalThis.prismaGlobal = prisma;

export {prisma}






