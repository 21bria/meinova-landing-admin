// ~/constants/menus/index.ts
import type { NavMenu } from "~/types/nav"
import { menusDashboard } from "./dashboard"
import { menusCms } from "./cms"
import { menusSystem } from "./system"

export const navMenu: NavMenu[] = [
  ...menusDashboard,
  ...menusCms,
  ...menusSystem,
]