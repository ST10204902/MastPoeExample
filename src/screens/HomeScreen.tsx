import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native-paper';
import { MenuItemCard } from '../components/MenuItemCard';
import { useMenuItemsContext } from '../context/MenuItemsContext';
import { MenuItem } from '../models/MenuItem';
import { homeScreenStyles } from '../styles';

const MenuListHeader = ({ totalItems }: { totalItems: number }) => (
  <>
    <Text variant="headlineLarge" style={homeScreenStyles.heading}>
      Christoffel's Menu
    </Text>
    <Text variant="titleMedium" style={homeScreenStyles.subheading}>
      Total Dishes: {totalItems}
    </Text>
  </>
);

export const HomeScreen = () => {
  const { menuItems, totalItems } = useMenuItemsContext();

  const renderItem = ({ item }: { item: MenuItem }) => <MenuItemCard item={item} />;

  return (
    <SafeAreaView style={homeScreenStyles.container} edges={['top', 'left', 'right']}>
      <FlatList
        data={menuItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={homeScreenStyles.content}
        style={homeScreenStyles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<MenuListHeader totalItems={totalItems} />}
        ListEmptyComponent={
          <Text variant="bodyMedium" style={homeScreenStyles.emptyState}>
            Start by adding a dish to today's menu.
          </Text>
        }
      />
    </SafeAreaView>
  );
};
