import { defineHandler, EventHandler, EventHandlerResponse, H3Event, H3RouteMeta } from "h3";
import { getRequestEvent, RequestEvent } from "solid-js/web";
import { provideRequestEvent } from "solid-js/web/storage";
import { getFetchEvent } from "./fetchEvent";

type MaybePromise<T = unknown> = T | Promise<T>;

type Middleware = (
  event: RequestEvent,
  next: () => MaybePromise<unknown | undefined>
) => MaybePromise<unknown | undefined>;

interface RequestEventHandler<
  _RequestT extends RequestEvent = RequestEvent,
  _ResponseT extends EventHandlerResponse = EventHandlerResponse
> {
  (event: _RequestT): _ResponseT;
  meta?: H3RouteMeta;
}

interface EventHandlerObject<
  _RequestT extends RequestEvent = RequestEvent,
  _ResponseT extends EventHandlerResponse = EventHandlerResponse
> {
  handler?: RequestEventHandler<_RequestT, _ResponseT>;
  middleware?: Middleware[];
  meta?: H3RouteMeta;
}

export function defineRequestHandler<T extends RequestEventHandler>(input: T): EventHandler;
export function defineRequestHandler<T extends EventHandlerObject>(input: T): EventHandler;
export function defineRequestHandler(input: RequestEventHandler | EventHandlerObject) {
  if (typeof input === "function") {
    return defineHandler(wrapFetchEvent2(input));
  }

  return defineHandler({
    handler: input.handler ? wrapFetchEvent2(input.handler) : undefined,
    middleware: input.middleware ? input.middleware.map(wrapFetchEvent3) : undefined,
    meta: input.meta
  });
}

export const wrapFetchEvent =
  <T extends EventHandler>(fn: T) =>
  (e: H3Event) =>
    provideRequestEvent(getFetchEvent(e), () => fn(e));
const wrapFetchEvent2 = <T extends RequestEventHandler>(fn: T) =>
  wrapFetchEvent(() => fn(getRequestEvent()!));
export const wrapFetchEvent3 =
  <T extends Middleware>(fn: T) =>
  (e: H3Event, next: () => MaybePromise<unknown | undefined>) =>
    provideRequestEvent(getFetchEvent(e), () => fn(getRequestEvent()!, next));
