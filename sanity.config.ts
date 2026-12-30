'use client';

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "rochester-classical-guitar",
  title: "Rochester Classical Guitar Society",
  basePath: "/studio",
  // The studio route only renders this config once a real project ID
  // is configured; the placeholder keeps imports from crashing before then.
  projectId: projectId || "placeholder",
  dataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
