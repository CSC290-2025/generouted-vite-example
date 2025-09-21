// Generouted, changes to this file will be overridden
/* eslint-disable */

import { components, hooks, utils } from "@generouted/react-router/client";

export type Path =
  | `/`
  | `/about`
  | `/dashboard`
  | `/example/src/context/auth`
  | `/gallery`
  | `/gallery/:id`
  | `/login`
  | `/posts`
  | `/posts/:id`
  | `/posts/:id/:pid?`
  | `/posts/:id/deep`
  | `/profile`
  | `/register`
  | `/splat/*`;

export type Params = {
  "/gallery/:id": { id: string };
  "/posts/:id": { id: string };
  "/posts/:id/:pid?": { id: string; pid?: string };
  "/posts/:id/deep": { id: string };
  "/splat/*": { "*": string };
};

export type ModalPath = `/modal`;

export const { Link, Navigate } = components<Path, Params>();
export const { useModals, useNavigate, useParams } = hooks<
  Path,
  Params,
  ModalPath
>();
export const { redirect } = utils<Path, Params>();
