/**
 * 系统路由列表
 */
export default [
  {
    path: "/",
    name: "首页",
    component: () => import("@/views/Home/index.vue"),
  },
];
