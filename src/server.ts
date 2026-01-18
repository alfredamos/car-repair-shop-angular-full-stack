import {
  AngularNodeAppEngine,
  CommonEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express, {Request, Response} from 'express';
import { join } from 'node:path';
import cookieParser from 'cookie-parser';
import bootstrap from './main.server';
import {APP_BASE_HREF} from '@angular/common';
import {existsSync} from 'node:fs';
import cors from 'cors';

import {authenticationMiddleware} from './middlewares/authenticationMiddleware.middleware';
import notFoundRouteMiddleware from './middlewares/notFoundRouteMiddleware.middleware';
import errorHandlerMiddleware from './middlewares/errorHandlerMiddleware.middleware';

import authRoute from './routes/auth.route';
import customerRoute from './routes/customer.route';
import ticketRoute from './routes/ticket.route';
import tokenRoute from './routes/token.route';
import userRoute from './routes/user.route';


const commonEngine = new CommonEngine();

const browserDistFolder = join(import.meta.dirname, '../browser');

const indexHtml = existsSync(join(browserDistFolder, 'index.html')) ? join(browserDistFolder, 'index.html') : '';

const app = express();
const angularApp = new AngularNodeAppEngine();

//----> Allow json
app.use(express.json());

//----> Activate cors.
app.use(
  cors({
    credentials: true,
    origin: ["http://localhost:4200"],
  })
);

//----> Url encoded
app.use(express.urlencoded({ extended: true }));

//----> Parse cookie.
app.use(cookieParser());

//----> Authenticate user.
app.use(authenticationMiddleware);

//----> Auth routes.
app.use("/api/auth", authRoute);
+
//----> Customer routes.
app.use("/api/customers", customerRoute);

//----> Ticket routes.
app.use("/api/tickets", ticketRoute);

//----> Token routes.
app.use("/api/tokens", tokenRoute);

//----> User routes.
app.use("/api/users", userRoute);

//----> Handle all other requests by rendering the Angular application.
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});


app.get("/*splat", (req: Request, res: Response) => {
  //----> Generate or retrieve the nonce for this request
  const nonce = 'yourGeneratedNonceValue'; // Replace with actual generation logic

  commonEngine
    .render({
      bootstrap,
      document: indexHtml,
      url: `${req.protocol}://${req.get('host')}${req.originalUrl}`,
      publicPath: browserDistFolder,
      //----> Pass the nonce to the application using extraProviders
      providers: [
        { provide: APP_BASE_HREF, useValue: req.baseUrl },
        //----> A custom injection token for the nonce
        { provide: 'CSP_NONCE', useValue: nonce }
      ],
    })
    .then(html => res.send(html))
    .catch(err => res.status(500).send(err));
});

//----> Not found routes and error middleware.
app.use(notFoundRouteMiddleware);
app.use(errorHandlerMiddleware);

// Check if this module is the main entry point
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}


//----> Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
export const reqHandler = createNodeRequestHandler(app);
