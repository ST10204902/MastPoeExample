# Christoffel’s Culinary Menu Manager – Developer Technical Specification

## 1. Project Setup
**Framework:** React Native (Expo)  
**Language:** TypeScript  
**Package Manager:** npm or yarn  

### Commands
```bash
npx create-expo-app christoffel-menu --template expo-template-blank-typescript
cd christoffel-menu
npm install @react-navigation/native @react-navigation/native-stack react-native-paper
```

---

## 2. Folder Structure
```
christoffel-menu/
├── App.tsx
├── src/
│   ├── components/
│   │   ├── MenuItemCard.tsx
│   │   └── AddMenuForm.tsx
│   ├── screens/
│   │   └── HomeScreen.tsx
│   ├── models/
│   │   └── MenuItem.ts
│   ├── hooks/
│   │   └── useMenuItems.ts
│   ├── theme/
│   │   └── colors.ts
│   └── utils/
│       └── validateInput.ts
└── assets/
    └── icon.png
```

---

## 3. Component Responsibilities

| Component | Purpose |
|------------|----------|
| **MenuItemCard.tsx** | Displays dish details (name, course, description, price). |
| **AddMenuForm.tsx** | Handles input fields and button logic for adding items. |
| **HomeScreen.tsx** | Combines menu list and form components; displays total items. |
| **useMenuItems.ts** | Custom hook for managing menu state and logic. |
| **validateInput.ts** | Utility for input validation. |
| **colors.ts** | Defines theme constants. |

---

## 4. Core Data Model

```ts
export type CourseType = 'Starter' | 'Main' | 'Dessert';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: CourseType;
  price: number;
}
```

---

## 5. Hook Logic (`useMenuItems.ts`)

```ts
import { useState } from 'react';
import { MenuItem } from '../models/MenuItem';

export const useMenuItems = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const addItem = (item: MenuItem) => setMenuItems([...menuItems, item]);
  const totalItems = menuItems.length;

  return { menuItems, addItem, totalItems };
};
```

---

## 6. Component Outline

### AddMenuForm.tsx
```tsx
export default function AddMenuForm({ onAdd }: { onAdd: (item: MenuItem) => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<CourseType>('Starter');
  const [price, setPrice] = useState('');

  const handleSubmit = () => {
    if (!name || !description || !price) {
      Alert.alert('Please fill all fields');
      return;
    }
    onAdd({ id: Date.now().toString(), name, description, course, price: parseFloat(price) });
    setName(''); setDescription(''); setPrice('');
  };

  return (
    <View>
      <TextInput placeholder="Dish Name" value={name} onChangeText={setName} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} />
      <Picker selectedValue={course} onValueChange={setCourse}>
        <Picker.Item label="Starter" value="Starter" />
        <Picker.Item label="Main" value="Main" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>
      <TextInput placeholder="Price" keyboardType="numeric" value={price} onChangeText={setPrice} />
      <Button title="Add Dish" onPress={handleSubmit} />
    </View>
  );
}
```

### MenuItemCard.tsx
```tsx
export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <Card style={{ marginVertical: 8 }}>
      <Card.Title title={item.name} subtitle={item.course} />
      <Card.Content>
        <Text>{item.description}</Text>
        <Text style={{ fontWeight: 'bold' }}>R{item.price}</Text>
      </Card.Content>
    </Card>
  );
}
```

### HomeScreen.tsx
```tsx
export default function HomeScreen() {
  const { menuItems, addItem, totalItems } = useMenuItems();

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Christoffel’s Menu 🍽️</Text>
      <Text>Total Dishes: {totalItems}</Text>
      <AddMenuForm onAdd={addItem} />
      {menuItems.map(item => <MenuItemCard key={item.id} item={item} />)}
    </ScrollView>
  );
}
```

---

## 7. Styling & Theme (`colors.ts`)
```ts
export const colors = {
  primary: '#5C4033',
  secondary: '#E8D5C4',
  accent: '#C08457',
};
```

---

## 8. Testing
- Verify new item addition.  
- Ensure total count updates dynamically.  
- Check UI alignment across Android and iOS.  
- Test with invalid inputs.

---

## 9. Deliverables for Submission
- ✅ GitHub Repo with proper commits  
- ✅ Demo video (YouTube unlisted link)  
- ✅ Functional app that runs via `expo start`
