import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native-paper';
import { AddMenuForm } from '../components/AddMenuForm';
import { useMenuItemsContext } from '../context/MenuItemsContext';
import { addMenuScreenStyles } from '../styles';

export const AddMenuScreen = () => {
  const { addMenuItem } = useMenuItemsContext();

  return (
    <SafeAreaView style={addMenuScreenStyles.container} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={addMenuScreenStyles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
      >
        <ScrollView
          contentContainerStyle={addMenuScreenStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text variant="headlineMedium" style={addMenuScreenStyles.title}>
            Add New Dish
          </Text>
          <Text variant="bodyMedium" style={addMenuScreenStyles.description}>
            {"Capture the dish details to include it in Christoffel's daily menu."}
          </Text>
          <AddMenuForm onAdd={addMenuItem} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
