export type CourseType = 'Starter' | 'Main' | 'Dessert';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: CourseType;
  price: number;
}

export interface MenuItemFormValues {
  name: string;
  description: string;
  course: CourseType;
  price: string;
}
