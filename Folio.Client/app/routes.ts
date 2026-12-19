import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [

  route("/login", "routes/LoginPage.tsx"),

  layout("layouts/AppLayout.tsx", [
      index("routes/HomePage.tsx"),

    route("/templates", "routes/TemplatesPage.tsx"),
    route("/templates/new", "routes/TemplateCreatePage.tsx"),
    route("/templates/:id", "routes/TemplatePage.tsx"),
    route("/templates/:id/schema", "routes/TemplateSchemaUpdatePage.tsx"),
    route("/documents", "routes/DocumentsPage.tsx"),
    route("/test", "routes/TestApiPage.tsx")
  ])
] satisfies RouteConfig;
