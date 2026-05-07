import hub from "./solutions/index.html";
import employee from "./solutions/employee-training.html";
import outsource from "./solutions/outsource-training.html";
import customer from "./solutions/customer-training.html";
import enterprise from "./solutions/enterprise-training.html";

const server = Bun.serve({
  port: 3000,
  routes: {
    "/": Response.redirect("/solutions", 302),
    "/solutions": hub,
    "/solutions/": hub,
    "/solutions/employee-training": employee,
    "/solutions/outsource-training": outsource,
    "/solutions/customer-training": customer,
    "/solutions/enterprise-training": enterprise,
  },
  development: {
    hmr: true,
    console: true,
  },
});

console.log(`Eduqat LP running at ${server.url}`);
