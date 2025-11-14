import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "../backend/spec/openapi.json",
  output: "src/client"
});
