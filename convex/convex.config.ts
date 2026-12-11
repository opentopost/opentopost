import { defineApp } from "convex/server";
import convexKindeBilling from "convex-kinde-billing/convex.config";
import weflayr from "convex-weflayr/convex.config";

const app = defineApp();
app.use(convexKindeBilling);
app.use(weflayr);

export default app;
