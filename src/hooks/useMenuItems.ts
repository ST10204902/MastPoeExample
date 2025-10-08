import { useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { MenuItem, MenuItemFormValues } from '../models/MenuItem';
import { validateMenuItemInput } from '../utils/validateInput';

export interface UseMenuItemsResult {
  menuItems: MenuItem[];
  totalItems: number;
  addMenuItem: (values: MenuItemFormValues) => void;
}

export const useMenuItems = (): UseMenuItemsResult => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const addMenuItem = useCallback((values: MenuItemFormValues) => {
    const result = validateMenuItemInput(values);
    if (!result.valid) {
      const firstMessage = Object.values(result.errors)[0];
      if (firstMessage) {
        Alert.alert('Invalid input', firstMessage);
      }
      return;
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: values.name.trim(),
      description: values.description.trim(),
      course: values.course,
      price: Number(values.price),
    };

    setMenuItems(current => [...current, newItem]);
  }, []);

  const totalItems = useMemo(() => menuItems.length, [menuItems]);

  return {
    menuItems,
    totalItems,
    addMenuItem,
  };
};
