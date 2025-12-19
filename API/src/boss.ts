import { PgBoss } from "pg-boss";
const connectionString = `${process.env.DATABASE_URL}`

export const boss = new PgBoss({
    connectionString: connectionString
});

const startBoss = async () => {
    await boss.start();
}
startBoss();