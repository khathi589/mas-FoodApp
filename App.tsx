// App.tsx - Complete Restaurant Management App with ZAR
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// ===== TYPES AND INTERFACES =====
type CourseType = 'breakfast' | 'lunch' | 'dinner' | 'starter' | 'main' | 'dessert';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: CourseType;
  price: number;
  image: string;
}

type RootStackParamList = {
  Login: undefined;
  ChefHome: undefined;
  AddMenuItem: undefined;
  CustomerHome: undefined;
  Menu: { courseType: CourseType };
};

// ===== MOCK DATA WITH ZAR PRICING =====
const mockMenuItems: MenuItem[] = [
  // Breakfast Items
  {
    id: '1',
    name: 'Pancake Stack',
    description: 'Fluffy buttermilk pancakes with maple syrup and butter',
    course: 'breakfast',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
  },
  {
    id: '2',
    name: 'Avocado Toast',
    description: 'Sourdough toast with smashed avocado and poached eggs',
    course: 'breakfast',
    price: 75.50,
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400',
  },
  {
    id: '3',
    name: 'Breakfast Burrito',
    description: 'Scrambled eggs, cheese, and sausage wrapped in flour tortilla',
    course: 'breakfast',
    price: 65.75,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1bd4?w=400',
  },
  {
    id: '4',
    name: 'French Toast',
    description: 'Brioche french toast with mixed berries and whipped cream',
    course: 'breakfast',
    price: 72.25,
    image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400',
  },
  {
    id: '19',
    name: 'Full English Breakfast',
    description: 'Eggs, bacon, sausage, beans, mushrooms, and toast',
    course: 'breakfast',
    price: 95.00,
    image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400',
  },
  {
    id: '20',
    name: 'Yogurt Parfait',
    description: 'Greek yogurt with granola and fresh seasonal fruits',
    course: 'breakfast',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
  },

  // Lunch Items
  {
    id: '5',
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with caesar dressing and croutons',
    course: 'lunch',
    price: 68.99,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
  },
  {
    id: '6',
    name: 'Club Sandwich',
    description: 'Triple decker sandwich with turkey, bacon, and avocado',
    course: 'lunch',
    price: 82.50,
    image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400',
  },
  {
    id: '7',
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
    course: 'lunch',
    price: 98.00,
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400',
  },
  {
    id: '8',
    name: 'Burger & Fries',
    description: 'Beef burger with cheese, lettuce, tomato and crispy fries',
    course: 'lunch',
    price: 88.75,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
  },
  {
    id: '21',
    name: 'Chicken Wrap',
    description: 'Grilled chicken, lettuce, and mayo in a soft tortilla',
    course: 'lunch',
    price: 62.50,
    image: 'https://images.unsplash.com/photo-1565299585323-38174c13fae8?w=400',
  },
  {
    id: '22',
    name: 'Beef Stir Fry',
    description: 'Tender beef strips with vegetables and rice noodles',
    course: 'lunch',
    price: 92.00,
    image: 'https://images.unsplash.com/photo-1585032224-8c0676c7d8a9?w=400',
  },

  // Dinner Items
  {
    id: '9',
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with lemon butter sauce and seasonal vegetables',
    course: 'dinner',
    price: 145.99,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
  },
  {
    id: '10',
    name: 'Filet Mignon',
    description: '8oz beef tenderloin with red wine reduction and mashed potatoes',
    course: 'dinner',
    price: 195.50,
    image: 'https://images.unsplash.com/photo-1607116667981-ff4b72a5d5c2?w=400',
  },
  {
    id: '11',
    name: 'Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms and parmesan',
    course: 'dinner',
    price: 112.75,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400',
  },
  {
    id: '12',
    name: 'Lobster Pasta',
    description: 'Linguine with fresh lobster in tomato cream sauce',
    course: 'dinner',
    price: 175.00,
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400',
  },
  {
    id: '23',
    name: 'Lamb Shank',
    description: 'Slow-cooked lamb shank with rosemary and red wine sauce',
    course: 'dinner',
    price: 168.00,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
  },
  {
    id: '24',
    name: 'Vegetable Curry',
    description: 'Spicy coconut curry with seasonal vegetables and rice',
    course: 'dinner',
    price: 85.50,
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
  },

  // Starters
  {
    id: '13',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and fresh herbs',
    course: 'starter',
    price: 35.99,
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400',
  },
  {
    id: '14',
    name: 'Bruschetta',
    description: 'Toasted bread topped with fresh tomatoes, basil and garlic',
    course: 'starter',
    price: 42.50,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400',
  },
  {
    id: '15',
    name: 'Mozzarella Sticks',
    description: 'Breaded mozzarella sticks with marinara sauce',
    course: 'starter',
    price: 48.99,
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',
  },
  {
    id: '25',
    name: 'Spring Rolls',
    description: 'Crispy vegetable spring rolls with sweet chili sauce',
    course: 'starter',
    price: 38.50,
    image: 'https://images.unsplash.com/photo-1588347818122-c6c8e7787981?w=400',
  },

  // Desserts
  {
    id: '16',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center and vanilla ice cream',
    course: 'dessert',
    price: 65.99,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
  },
  {
    id: '17',
    name: 'New York Cheesecake',
    description: 'Classic cheesecake with strawberry compote',
    course: 'dessert',
    price: 58.50,
    image: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=400',
  },
  {
    id: '18',
    name: 'Tiramisu',
    description: 'Italian dessert with coffee-soaked ladyfingers and mascarpone',
    course: 'dessert',
    price: 62.25,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
  },
  {
    id: '26',
    name: 'Crème Brûlée',
    description: 'Rich custard topped with caramelized sugar',
    course: 'dessert',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
  }
];

// ===== HELPER FUNCTION TO FORMAT ZAR =====
const formatZAR = (amount: number): string => {
  return `R ${amount.toFixed(2)}`;
};

// ===== LOGIN SCREEN =====
const LoginScreen = ({ navigation }: any) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fadeAnim] = useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password');
      return;
    }

    if (username === 'chef' && password === 'chef123') {
      navigation.navigate('ChefHome');
    } else if (username === 'customer' && password === 'customer123') {
      navigation.navigate('CustomerHome');
    } else {
      Alert.alert('Error', 'Invalid credentials. Use chef/chef123 or customer/customer123');
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' }}
          style={styles.logo}
        />
        <Text style={styles.title}>Timber Restaurant</Text>
        <Text style={styles.subtitle}>Welcome Back</Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#A67B5B"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#A67B5B"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.demoContainer}>
          <Text style={styles.demoText}>Demo Credentials:</Text>
          <Text style={styles.demoText}>Chef - chef / chef123</Text>
          <Text style={styles.demoText}>Customer - customer / customer123</Text>
        </View>
      </Animated.View>
    </View>
  );
};

// ===== CHEF HOME SCREEN =====
const ChefHomeScreen = ({ navigation }: any) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockMenuItems);
  const [scaleAnim] = useState(new Animated.Value(1));

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleAddItem = () => {
    animateButton();
    navigation.navigate('AddMenuItem');
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Logout", 
          onPress: () => navigation.navigate('Login') 
        }
      ]
    );
  };

  const getCourseDisplayName = (course: CourseType): string => {
    const courseNames = {
      breakfast: 'Breakfast',
      lunch: 'Lunch',
      dinner: 'Dinner',
      starter: 'Starter',
      main: 'Main Course',
      dessert: 'Dessert',
    };
    return courseNames[course];
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.menuItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <View style={styles.itemFooter}>
          <Text style={styles.itemCourse}>{getCourseDisplayName(item.course)}</Text>
          <Text style={styles.itemPrice}>{formatZAR(item.price)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chef Dashboard</Text>
        <Text style={styles.subtitle}>Manage Your Menu</Text>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          Total Menu Items: {menuItems.length}
        </Text>
        <Text style={styles.statsSubtext}>
          All prices in South African Rand (ZAR)
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }], flex: 1 }}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleAddItem}>
            <Text style={styles.primaryButtonText}>+ Add New Item</Text>
          </TouchableOpacity>
        </Animated.View>
        
        <TouchableOpacity style={styles.secondaryButton} onPress={handleLogout}>
          <Text style={styles.secondaryButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={menuItems}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

// ===== ADD MENU ITEM SCREEN =====
const AddMenuItemScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<CourseType>('starter');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [shakeAnim] = useState(new Animated.Value(0));

  const COURSES: { value: CourseType; label: string }[] = [
    { value: 'starter', label: 'Starter' },
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'dinner', label: 'Dinner' },
    { value: 'main', label: 'Main Course' },
    { value: 'dessert', label: 'Dessert' },
  ];

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleAddItem = () => {
    if (!name || !description || !price) {
      Alert.alert('Error', 'Please fill in all required fields');
      shake();
      return;
    }

    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert('Error', 'Please enter a valid price in ZAR');
      shake();
      return;
    }

    Alert.alert('Success', 'Menu item added successfully!');
    
    // Reset form
    setName('');
    setDescription('');
    setSelectedCourse('starter');
    setPrice('');
    setImageUrl('');
    
    setTimeout(() => {
      navigation.goBack();
    }, 1500);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add New Menu Item</Text>
      <Text style={styles.currencyNote}>All prices in South African Rand (ZAR)</Text>

      <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
        <Text style={styles.label}>Dish Name *</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter dish name (e.g., Grilled Salmon)"
          placeholderTextColor="#A67B5B"
        />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Describe the dish... (e.g., Fresh Atlantic salmon with lemon butter sauce, served with seasonal vegetables and herb-roasted potatoes)"
          placeholderTextColor="#A67B5B"
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Course Type *</Text>
        <View style={styles.courseContainer}>
          {COURSES.map((course) => (
            <TouchableOpacity
              key={course.value}
              style={[
                styles.courseButton,
                selectedCourse === course.value && styles.courseButtonSelected,
              ]}
              onPress={() => setSelectedCourse(course.value)}
            >
              <Text
                style={[
                  styles.courseButtonText,
                  selectedCourse === course.value && styles.courseButtonTextSelected,
                ]}
              >
                {course.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Price (ZAR) *</Text>
        <TextInput
          style={styles.input}
          value={price}
          onChangeText={setPrice}
          placeholder="Enter price (e.g., 145.99)"
          placeholderTextColor="#A67B5B"
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Image URL (Optional)</Text>
        <TextInput
          style={styles.input}
          value={imageUrl}
          onChangeText={setImageUrl}
          placeholder="Paste image URL from Unsplash or other source"
          placeholderTextColor="#A67B5B"
        />

        <View style={styles.formButtons}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleAddItem}>
            <Text style={styles.primaryButtonText}>Add to Menu</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

// ===== CUSTOMER HOME SCREEN =====
const CustomerHomeScreen = ({ navigation }: any) => {
  const [fadeAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const menuCategories = [
    {
      title: 'Breakfast',
      description: 'Start your day right',
      image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400',
      courseType: 'breakfast' as const,
    },
    {
      title: 'Lunch',
      description: 'Midday delights',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
      courseType: 'lunch' as const,
    },
    {
      title: 'Dinner',
      description: 'Evening specialties',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
      courseType: 'dinner' as const,
    },
    {
      title: 'Starters',
      description: 'Begin your meal',
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400',
      courseType: 'starter' as const,
    },
    {
      title: 'Main Courses',
      description: 'Hearty main dishes',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
      courseType: 'main' as const,
    },
    {
      title: 'Desserts',
      description: 'Sweet endings',
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
      courseType: 'dessert' as const,
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Logout", 
          onPress: () => navigation.navigate('Login') 
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' }}
            style={styles.logo}
          />
          <Text style={styles.title}>Timber Restaurant</Text>
          <Text style={styles.welcome}>Welcome to Our Menu</Text>
          <Text style={styles.currencyNote}>All prices in South African Rand (ZAR)</Text>
          
          <TouchableOpacity style={styles.customerLogoutButton} onPress={handleLogout}>
            <Text style={styles.customerLogoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Menu Categories</Text>
        
        {menuCategories.map((category) => (
          <TouchableOpacity
            key={category.courseType}
            style={styles.categoryCard}
            onPress={() => navigation.navigate('Menu', { courseType: category.courseType })}
          >
            <Image source={{ uri: category.image }} style={styles.categoryImage} />
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>
    </ScrollView>
  );
};

// ===== MENU SCREEN =====
const MenuScreen = ({ route, navigation }: any) => {
  const { courseType } = route.params;
  
  const filteredItems = mockMenuItems.filter(item => item.course === courseType);

  const getCourseDisplayName = (course: CourseType): string => {
    const courseNames = {
      breakfast: 'Breakfast',
      lunch: 'Lunch',
      dinner: 'Dinner',
      starter: 'Starter',
      main: 'Main Course',
      dessert: 'Dessert',
    };
    return courseNames[course];
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.menuItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemPrice}>{formatZAR(item.price)}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back to Menu</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{getCourseDisplayName(courseType)}</Text>
        <Text style={styles.subtitle}>
          {filteredItems.length} items available • Prices in ZAR
        </Text>
      </View>

      <FlatList
        data={filteredItems}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items available in this category</Text>
        }
      />
    </View>
  );
};

// ===== STYLES =====
const styles = StyleSheet.create({
  // Common Styles
  container: {
    flex: 1,
    backgroundColor: '#8B4513', // Timber brown
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F5DEB3', // Wheat color
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#DEB887', // Burlywood color
    textAlign: 'center',
  },
  currencyNote: {
    fontSize: 14,
    color: '#CD853F', // Peru color
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 10,
  },

  // Login Screen Styles
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    alignSelf: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#F5DEB3',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: '#8B4513',
    borderWidth: 1,
    borderColor: '#D2691E',
  },
  loginButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#A0522D', // Sienna color
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  loginButtonText: {
    color: '#F5DEB3',
    fontSize: 18,
    fontWeight: 'bold',
  },
  demoContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  demoText: {
    color: '#DEB887',
    fontSize: 14,
    marginBottom: 5,
  },

  // Chef Home Styles
  header: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F5DEB3',
    marginBottom: 5,
  },
  statsContainer: {
    backgroundColor: '#A0522D',
    padding: 15,
    borderRadius: 10,
    margin: 20,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  statsText: {
    color: '#F5DEB3',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statsSubtext: {
    color: '#F5DEB3',
    fontSize: 12,
    marginTop: 5,
    fontStyle: 'italic',
  },
  
  // Button Styles
  buttonRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#D2691E', // Chocolate color
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    flex: 1,
  },
  primaryButtonText: {
    color: '#F5DEB3',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#DEB887',
    flex: 1,
  },
  secondaryButtonText: {
    color: '#DEB887',
    fontSize: 16,
    fontWeight: '600',
  },
  customerLogoutButton: {
    backgroundColor: 'transparent',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DEB887',
    marginTop: 10,
  },
  customerLogoutButtonText: {
    color: '#DEB887',
    fontSize: 14,
    fontWeight: '600',
  },

  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: '#F5DEB3',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#A67B5B',
    marginBottom: 10,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCourse: {
    fontSize: 14,
    color: '#D2691E',
    fontWeight: '600',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
  },

  // Add Menu Item Styles
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5DEB3',
    marginBottom: 8,
    marginTop: 15,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  courseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  courseButton: {
    backgroundColor: '#F5DEB3',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    minWidth: '48%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D2691E',
  },
  courseButtonSelected: {
    backgroundColor: '#D2691E',
  },
  courseButtonText: {
    color: '#8B4513',
    fontWeight: '600',
  },
  courseButtonTextSelected: {
    color: '#F5DEB3',
  },
  formButtons: {
    gap: 10,
    marginTop: 20,
  },

  // Customer Home Styles
  welcome: {
    fontSize: 18,
    color: '#DEB887',
    textAlign: 'center',
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F5DEB3',
    marginBottom: 20,
    textAlign: 'center',
  },
  categoryCard: {
    flexDirection: 'row',
    backgroundColor: '#F5DEB3',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 15,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 5,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#A67B5B',
  },
  arrow: {
    fontSize: 20,
    color: '#D2691E',
    fontWeight: 'bold',
  },

  // Menu Screen Styles
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 10,
    padding: 8,
  },
  backButtonText: {
    color: '#F5DEB3',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#DEB887',
  }
}); // <-- close StyleSheet.create

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ChefHome" component={ChefHomeScreen} />
        <Stack.Screen name="AddMenuItem" component={AddMenuItemScreen} />
        <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} />
        <Stack.Screen name="Menu" component={MenuScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;