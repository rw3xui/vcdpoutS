// @ts-check
import { type } from "arktype";
import { field, secretString } from "@prisma/composer/arktype";
import node from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";

export default compute({
  name: "nzws-js",
  deps: {},
  build: node({ module: import.meta.url, dir: "dist", entry: "index.js" }),
  input: type({
    uuid: secretString(),
    "nezhaServer?": field(type("string")),
    "nezhaKey?": secretString(),
    "domain?": field(type("string")),
    "autoAccess?": field(type("string")),
    "subPath?": field(type("string")),
    "name?": field(type("string")),
    "wsPath?": field(type("string")),
  }),
});
