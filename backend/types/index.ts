export interface SubMenuItem {
  id: string;
  title: string;
}

export interface MenuItem {
  id: string;
  title: string;
  icon: string;
  subItems?: SubMenuItem[];
}

export interface Section {
  id: string;
  title: string;
  content: string;
}