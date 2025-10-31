import type { PluginItem } from "@babel/core";
import babel from "@babel/core";
import * as t from "@babel/types";
import { sep as osSep } from "path";
import { basename, relative, sep } from "path/posix";
import { PluginOption } from "vite";

const idTransform = (id: string): PluginItem => {
  return {
    visitor: {
      Program(path) {
        path.node.body.unshift(
          t.exportNamedDeclaration(
            t.variableDeclaration("const", [
              t.variableDeclarator(t.identifier("id$$"), t.stringLiteral(id))
            ])
          )
        );
      }
    }
  };
};

const importTransform = (): PluginItem => {
  return {
    visitor: {
      ImportDeclaration(path) {
        if (path.node.source.value !== "solid-js") return;
        path.traverse({
          ImportSpecifier(subPath) {
            if (subPath.node.local.name !== "lazy") return;
            subPath.remove();
            path.insertAfter(
              t.importDeclaration(
                [t.importSpecifier(t.identifier("lazy"), t.identifier("lazy"))],
                t.stringLiteral("@solidjs/start")
              )
            );
          }
        });
      }
    }
  };
};

const lazy = (): PluginOption => {
  const cwd = process.cwd().replaceAll(osSep, sep);
  return {
    name: "solid-lazy-css",
    enforce: "pre",
    async transform(src, id) {
      if (!id.match(/(ts|js)x(\?.*)?$/)) return;

      // The transformed files either import "lazy" or css files
      // Therefore we skip, if the src doesn't have any import
      if (src.indexOf("import") === -1) return;

      const hasLazy = src.indexOf("lazy") !== -1;
      const localId = relative(cwd, id);

      const transformed = await babel.transformAsync(src, {
        plugins:
          this.environment.name !== "ssr"
            ? [importTransform()]
            : hasLazy
            ? [idTransform(localId), importTransform()]
            : [idTransform(localId)],
        parserOpts: {
          plugins: ["jsx", "typescript"]
        },
        filename: basename(id),
        ast: false,
        sourceMaps: true,
        configFile: false,
        babelrc: false,
        sourceFileName: id
      });

      if (!transformed?.code) return;

      const { code, map } = transformed;
      return { code, map };
    }
  };
};

export default lazy;
