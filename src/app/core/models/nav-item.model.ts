export interface NavSubItem {
  id: string;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  group?: string;
  children?: NavSubItem[];
}
