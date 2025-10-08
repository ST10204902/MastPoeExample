import { useState } from 'react';
import { Alert, View } from 'react-native';
import { Button, HelperText, RadioButton, Text, TextInput } from 'react-native-paper';
import { MenuItemFormValues, CourseType } from '../models/MenuItem';
import { validateMenuItemInput } from '../utils/validateInput';
import { addMenuFormStyles } from '../styles';

interface AddMenuFormProps {
  onAdd: (values: MenuItemFormValues) => void;
}

const defaultValues: MenuItemFormValues = {
  name: '',
  description: '',
  course: 'Starter',
  price: '',
};

export const AddMenuForm = ({ onAdd }: AddMenuFormProps) => {
  const [formState, setFormState] = useState<MenuItemFormValues>(defaultValues);
  const [showErrors, setShowErrors] = useState(false);

  const handleChange = <Field extends keyof MenuItemFormValues>(
    field: Field,
    value: MenuItemFormValues[Field],
  ) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const validation = validateMenuItemInput(formState);
    if (!validation.valid) {
      setShowErrors(true);
      const message = Object.values(validation.errors)[0];
      if (message) {
        Alert.alert('Check fields', message);
      }
      return;
    }

    onAdd(formState);
    setFormState(defaultValues);
    setShowErrors(false);
  };

  const errors = showErrors ? validateMenuItemInput(formState).errors : {};

  return (
    <View style={addMenuFormStyles.container}>
      <TextInput
        label="Dish Name"
        mode="outlined"
        value={formState.name}
        onChangeText={value => handleChange('name', value)}
        error={Boolean(errors.name)}
      />
      <HelperText type="error" visible={Boolean(errors.name)}>
        {errors.name}
      </HelperText>

      <TextInput
        label="Description"
        mode="outlined"
        multiline
        value={formState.description}
        onChangeText={value => handleChange('description', value)}
        error={Boolean(errors.description)}
      />
      <HelperText type="error" visible={Boolean(errors.description)}>
        {errors.description}
      </HelperText>

      <View style={addMenuFormStyles.courseGroup}>
        <Text variant="titleSmall" style={addMenuFormStyles.sectionLabel}>
          Course
        </Text>
        <RadioButton.Group
          onValueChange={value => handleChange('course', value as CourseType)}
          value={formState.course}
        >
          <View style={addMenuFormStyles.radioRow}>
            <RadioButton value="Starter" />
            <Text style={addMenuFormStyles.radioLabel}>Starter</Text>
          </View>
          <View style={addMenuFormStyles.radioRow}>
            <RadioButton value="Main" />
            <Text style={addMenuFormStyles.radioLabel}>Main</Text>
          </View>
          <View style={addMenuFormStyles.radioRow}>
            <RadioButton value="Dessert" />
            <Text style={addMenuFormStyles.radioLabel}>Dessert</Text>
          </View>
        </RadioButton.Group>
      </View>
      <HelperText type="error" visible={Boolean(errors.course)}>
        {errors.course}
      </HelperText>

      <TextInput
        label="Price (R)"
        mode="outlined"
        value={formState.price}
        onChangeText={value => handleChange('price', value)}
        keyboardType="decimal-pad"
        error={Boolean(errors.price)}
      />
      <HelperText type="error" visible={Boolean(errors.price)}>
        {errors.price}
      </HelperText>

      <Button mode="contained" onPress={handleSubmit} style={addMenuFormStyles.button}>
        Add Dish
      </Button>
    </View>
  );
};
