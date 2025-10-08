import { Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { Card, Text } from 'react-native-paper';
import { MenuItem } from '../models/MenuItem';
import { getMenuItemCardAnimatedStyle, menuItemCardStyles } from '../styles';

interface MenuItemCardProps {
  item: MenuItem;
}

export const MenuItemCard = ({ item }: MenuItemCardProps) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  return (
    <Animated.View style={getMenuItemCardAnimatedStyle(opacity)}>
      <Card style={menuItemCardStyles.card} mode="outlined">
        <Card.Title title={item.name} subtitle={`${item.course} | R${item.price.toFixed(2)}`} />
        <Card.Content>
          <Text variant="bodyMedium" style={menuItemCardStyles.description}>
            {item.description}
          </Text>
        </Card.Content>
      </Card>
    </Animated.View>
  );
};
