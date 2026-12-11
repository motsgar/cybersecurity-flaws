import mysql from 'mysql2/promise';
import fs from 'node:fs';
import path from 'node:path';

const schema = fs.readFileSync(
	path.join(import.meta.dirname, 'schema.sql'),
	'utf8'
);

const main = async () => {
	const connection = await mysql.createConnection({
		uri: process.env.DATABASE_URL,
		multipleStatements: true
	});
	await connection.query(schema);
	console.log('Database initialized');
	connection.end();
};

main().catch(err => {
	console.error(err);
	process.exit(1);
});
