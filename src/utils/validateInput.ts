import { MenuItemFormValues } from '../models/MenuItem';

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof MenuItemFormValues, string>>;
}

const isPositiveNumber = (value: string) => {
  const numeric = Number(value);
  return !Number.isNaN(numeric) && numeric > 0;
};

export const validateMenuItemInput = (values: MenuItemFormValues): ValidationResult => {
  const errors: ValidationResult['errors'] = {};

  if (!values.name.trim()) {
    errors.name = 'Dish name is required.';
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.';
  }

  if (!values.course) {
    errors.course = 'Course selection is required.';
  }

  if (!values.price.trim()) {
    errors.price = 'Price is required.';
  } else if (!isPositiveNumber(values.price)) {
    errors.price = 'Enter a valid price greater than 0.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
