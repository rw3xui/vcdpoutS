// @ts-check
import { appRoot } from "@prisma/composer";
import { variable } from "@prisma/composer-prisma-cloud";
import nzwsJsService from "./service.mjs";

export default appRoot("vcdpouts", ({ provision }) => {
  const uuid = provision(variable.secret({ name: "UUID" })); // Password credential for the VLESS, Trojan and SS proxy nodes.
  const nezhaServer = provision(variable({ name: "NEZHA_SERVER" })); // Address of the Nezha dashboard the agent reports to.
  const nezhaKey = provision(variable.secret({ name: "NEZHA_KEY" })); // Secret key that authenticates the agent with the Nezha dashboard.
  const domain = provision(variable({ name: "DOMAIN" })); // Public domain used when building subscription node links.
  const autoAccess = provision(variable({ name: "AUTO_ACCESS" })); // Set to true to let a keep-alive service ping the subscription URL.
  const subPath = provision(variable({ name: "SUB_PATH" })); // URL path that serves the subscription and accepts proxy WebSocket connections.
  const name = provision(variable({ name: "NAME" })); // Display name of the node shown in subscription links.
  const wsPath = provision(variable({ name: "WSPATH" })); // WebSocket path the proxy listens on.
  provision(nzwsJsService, {
    id: "nzwsjs",
    input: { uuid, nezhaServer, nezhaKey, domain, autoAccess, subPath, name, wsPath },
  });
});
