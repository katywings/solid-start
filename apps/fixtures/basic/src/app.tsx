import { MetaProvider, Title } from "@solidjs/meta";
import { Route, Router } from "@solidjs/router";
import { Suspense, lazy } from "solid-js";
import "./app.css";

export default function App() {
  return (
    <Router
      root={props => (
        <MetaProvider>
          <Title>SolidStart - Basic</Title>
          <a href="/">Index</a>
          <a href="/about">About</a>
          <Suspense>{props.children}</Suspense>
        </MetaProvider>
      )}
    >
      <Route path="/" component={lazy(() => import("./routes/index"))} />
      <Route path="/about" component={lazy(() => import("./routes/about"))} />
      <Route path="*404" component={lazy(() => import("./routes/[...404]"))} />
    </Router>
  );
}
