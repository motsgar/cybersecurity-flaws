import express from 'express';
import { createServer } from 'node:http';
import session from 'express-session';
import type { MySQLStore } from 'express-mysql-session'
import apiRoute from './api.ts';

const app = express();
const httpServer = createServer(app);
app.use(express.json());


export const startHttpServer = (port: number, sessionStore: MySQLStore, sessionSecret: string, serveFrontend: boolean) => {
	const sessionMiddleware = session({
		secret: sessionSecret,
		store: sessionStore,
		resave: true,
		saveUninitialized: true
	});

	app.use(sessionMiddleware);

	app.use('/api', apiRoute);

	if (serveFrontend) {
		app.use(express.static('webdist', { extensions: ['html'] }));
	}

	return new Promise<void>((resolve, reject) => {
		let listenStarted = false;
		httpServer.listen(port, () => {
			listenStarted = true;
			resolve();
		});
		httpServer.on('error', err => {
			if (!listenStarted) {
				reject(err);
				return;
			}
			console.error('http server error', err);
		});
	});
};
