import { connectToDB, initializeSessionStore } from './dbConnection.ts';
import { startHttpServer } from './server.ts';

// -------- parse environment variables --------
const port = parseInt(process.env.PORT || '3000', 10);
if (isNaN(port)) {
	throw new Error('PORT environment variable is not a valid number');
}
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
	throw new Error('DATABASE_URL environment variable is not set');
}
const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) {
	throw new Error('SESSION_SECRET environment variable is not set');
}
const serveFrontendRaw = (process.env.SERVE_FRONTEND ?? 'false').toLowerCase();
if (!(serveFrontendRaw === 'true' || serveFrontendRaw === 'false')) {
	throw new Error('SERVE_FRONTEND environment variable invalid')
}
const serveFrontend = serveFrontendRaw === 'true';


// -------- start the application --------
const start = async () => {
	await connectToDB(dbUrl)
	console.log('connected to db');

	const sessionStore = await initializeSessionStore()
	console.log('session store initialized');

	await startHttpServer(port, sessionStore, sessionSecret, serveFrontend)
	if (serveFrontend) {
		console.log(`prod http server is running at: http://localhost:${port}`)
	} else {
		console.log(`backend http server is running at: http://localhost:${port}`);
	}
};

start()
	.then(() => {
		console.log('application started');
	})
	.catch(err => {
		console.error('error starting application', err);
	});
