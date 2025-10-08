# Christoffel’s Culinary Menu Manager – Product Requirements Document (PRD)

## Project Overview
**Module:** MAST5112 – Mobile App Scripting  
**POE Part 2 Focus:** Adding logic, interactivity, and basic state management.  
**Framework:** React Native (Expo) with TypeScript  

---

## 1. Vision
Christoffel, a private chef, requires a mobile app that lets him dynamically manage his daily menus. This PRD focuses on implementing the app’s logic and user interface to allow menu creation, viewing, and simple data management.

---

## 2. Objectives
- Create an interactive React Native app.  
- Implement logic for adding and viewing menu items.  
- Display total items and maintain design consistency.  
- Prepare codebase for POE Part 3 enhancements.

---

## 3. Target Users

| User | Role | Goals |
|------|------|-------|
| Chef Christoffel | Admin / App Owner | Add, view, and manage menu items dynamically. |

---

## 4. Functional Requirements

| ID | Feature | Description | Acceptance Criteria |
|----|----------|--------------|----------------------|
| F1 | Add Menu Item | Chef can input dish name, description, course, and price. | Input validation prevents empty fields. |
| F2 | Predefined Courses | Dropdown includes “Starter,” “Main,” and “Dessert.” | Course selection required. |
| F3 | Display Menu | Menu items appear in scrollable list. | Each item shows name, description, course, and price. |
| F4 | Total Menu Count | Display number of menu items. | Updates automatically. |
| F5 | Temporary Storage | Store menu data in an in-memory array. | Data resets on reload. |

---

## 5. Non-Functional Requirements

| Category | Requirement |
|-----------|-------------|
| Performance | App loads in <3s and handles up to 50 menu items. |
| Usability | Simple, intuitive two-tap workflow. |
| Reliability | Prevent crashes via validation. |
| Code Quality | Modular TypeScript functions, consistent naming, comments. |
| Design | Cohesive font, color, and layout system. |

---

## 6. User Interface Design

### 6.1 Home Screen
- Header: “Christoffel’s Menu”  
- Count display for total dishes.  
- Scrollable menu list (FlatList).  
- Add Dish section with inputs for name, description, course, and price.  
- Button to add dish to list.

### 6.2 Wireframe
```
[Christoffel’s Menu 🍽️]
Total Dishes: 4
-----------------------------
Starter: Caprese Salad
“Tomatoes, mozzarella, basil”
R120
-----------------------------
Add Dish:
[Dish Name]
[Description]
[Course ▼]
[Price]
[+ Add Dish]
```

---

## 7. Visual Design System

| Element | Guideline |
|----------|------------|
| Font | Roboto / Sans-serif |
| Colors | Primary #5C4033, Secondary #E8D5C4, Accent #C08457 |
| Buttons | Rounded (8px), shadowed fill |
| Spacing | 16dp margins/padding |
| Animation | Fade-in for new items |

---

## 8. Data Model

```ts
type CourseType = 'Starter' | 'Main' | 'Dessert';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: CourseType;
  price: number;
}
```

---

## 9. Logic Flow

### Add Item
1. User fills all fields.
2. Button press triggers validation.
3. New item is appended to array.
4. List and counter update.

```ts
const handleAddItem = () => {
  if (!name || !description || !course || !price)
    return Alert.alert("All fields required");

  const newItem = { id: Date.now().toString(), name, description, course, price: parseFloat(price) };
  setMenuItems([...menuItems, newItem]);
};
```

---

## 10. Navigation
**Part 2:** Single HomeScreen only.  
**Part 3 (Future):** Separate AddItem and ViewMenu screens via React Navigation.

---

## 11. Deliverables
- GitHub repo with multiple, descriptive commits.  
- README including install instructions and demo link.  
- Video demonstration of features (2–3 min, unlisted YouTube).

---

## 12. Evaluation Mapping

| Rubric Item | Requirement |
|--------------|--------------|
| Add items | F1 |
| Display menu | F3 |
| Course list | F2 |
| Item count | F4 |
| User interface quality | Section 6 |
| GitHub & commits | Section 11 |
| Video demonstration | Section 11 |

---

## 13. Technical Stack
- **Frontend:** React Native (Expo)  
- **Language:** TypeScript  
- **UI Library:** React Native Paper / NativeBase  
- **State:** useState  
- **Navigation (Future):** React Navigation  

---

## 14. Risks & Mitigations
| Risk | Mitigation |
|------|-------------|
| Input errors | Validation alerts. |
| Duplicate entries | Auto-generate unique IDs. |
| Data loss | AsyncStorage planned for Part 3. |

---

## 15. Future Enhancements (Part 3)
- Separate AddItem screen.  
- Filter by course.  
- Display average price per course.  
- Remove menu items.  
- Modularize code with functions and changelog.

---

## 16. Success Criteria
✅ App compiles and runs without errors.  
✅ Menu logic works dynamically.  
✅ UI is clear and consistent.  
✅ GitHub repo and video submitted.
