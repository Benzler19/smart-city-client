// routes.jsx
import React from "react"
const routes = [
  { path: "/site", key: "Site", name: "Site", component: React.lazy(() => import("./views/site")) },
  { path: "/device", key: "Device", name: "Device", component: React.lazy(() => import("./views/device")) },
  { path: "/project", key: "Project", name: "Project", component: React.lazy(() => import("./views/project")) },
  { path: "/smart-traffic", key: "SmartTraffic", name: "SmartTraffic", component: React.lazy(() => import("./views/smart-traffic")) },
  { path: "/smart-ccoc", key: "SmartCcoc", name: "SmartCcoc", component: React.lazy(() => import("./views/smart-ccoc")) },
  { path: "/history-offline", key: "HistoryOffline", name: "HistoryOffline", component: React.lazy(() => import("./views/history-offline")) },
  { path: "/", key: "หน้าหลัก", name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/smart-ccoc")) },

]
export default routes
