import {RenderMode, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: "",
    renderMode: RenderMode.Client
  },
  {
    path: "login",
    renderMode: RenderMode.Server
  },
  {
    path: "signup",
    renderMode: RenderMode.Server
  },
  {

    path: '**',
    renderMode: RenderMode.Server
  },

];
