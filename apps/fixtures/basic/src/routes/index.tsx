import { Title } from "@solidjs/meta";
import { createAsync, query } from "@solidjs/router";
import Counter from "~/components/Counter";
import classes from "./index.module.css";

const getTitle = query(async () => {
  "use server"

  return "Hello World"
}, 'title');

export default function Home() {
  const title = createAsync(() => getTitle())
  return (
    <main>
      <Title>Hello World</Title>
      <h1 class={classes['title']}>{title()}</h1>
      <Counter />
      <p>
        Visit{" "}
        <a href="https://start.solidjs.com" target="_blank">
          start.solidjs.com
        </a>{" "}
        to learn how to build SolidStart apps.
      </p>
    </main>
  );
}
