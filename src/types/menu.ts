export type Menu = {
  id: number;
  title: string;
  path?: string;
  newTab: boolean;
  svg?: string;
  submenu?: Menu[];
};
