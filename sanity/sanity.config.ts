import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "tonimashiah",
  title: "Cookie Monster — Toni Mashiah",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "placeholder",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
