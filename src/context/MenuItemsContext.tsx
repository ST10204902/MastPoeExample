import { ReactNode, createContext, useContext } from 'react';
import { UseMenuItemsResult, useMenuItems } from '../hooks/useMenuItems';

const MenuItemsContext = createContext<UseMenuItemsResult | null>(null);

export const MenuItemsProvider = ({ children }: { children: ReactNode }) => {
  const value = useMenuItems();
  return <MenuItemsContext.Provider value={value}>{children}</MenuItemsContext.Provider>;
};

export const useMenuItemsContext = () => {
  const context = useContext(MenuItemsContext);
  if (!context) {
    throw new Error('useMenuItemsContext must be used within a MenuItemsProvider');
  }
  return context;
};
