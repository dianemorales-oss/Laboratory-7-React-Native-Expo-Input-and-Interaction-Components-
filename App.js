import React, { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const favoriteFoods = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Halo-halo' },
  { id: '5', name: 'Pancit' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const colors = {
    background: isDarkMode ? '#111111' : '#FFFFFF',
    text: isDarkMode ? '#F5F5F5' : '#222222',
    input: isDarkMode ? '#222222' : '#FFFFFF',
    inputBorder: isDarkMode ? '#666666' : '#BDBDBD',
    placeholder: isDarkMode ? '#AAAAAA' : '#777777',
    food: isDarkMode ? '#242424' : '#F1F1F1',
  };

  const showAlert = () => {
    Alert.alert('Hello!', 'You pressed the alert button.', [
      { text: 'OK' },
    ]);
  };

  const renderFood = ({ item, index }) => (
    <View style={[styles.foodItem, { backgroundColor: colors.food }]}>
      <Text style={[styles.foodNumber, { color: colors.text }]}>
        {index + 1}.
      </Text>
      <Text style={[styles.foodName, { color: colors.text }]}>
        {item.name}
      </Text>
    </View>
  );

  const ListHeader = () => (
    <View style={styles.listHeader}>
      <Text style={[styles.title, { color: colors.text }]}>Input Lab</Text>

      <Text style={[styles.label, { color: colors.text }]}>Your name</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.input,
            borderColor: colors.inputBorder,
            color: colors.text,
          },
        ]}
        placeholder="Enter your name"
        placeholderTextColor={colors.placeholder}
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
        returnKeyType="next"
      />
      <Text style={[styles.greeting, { color: colors.text }]}>
        {name ? `Hello, ${name}!` : 'Hello!'}
      </Text>

      <Text style={[styles.label, { color: colors.text }]}>Age</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.input,
            borderColor: colors.inputBorder,
            color: colors.text,
          },
        ]}
        placeholder="Enter your age"
        placeholderTextColor={colors.placeholder}
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        maxLength={3}
        returnKeyType="done"
      />

      <Text style={[styles.sectionLabel, { color: colors.text }]}>
        Counter
      </Text>
      <View style={styles.counterRow}>
        <View style={styles.counterButton}>
          <Button
            title="-"
            color="#666666"
            onPress={() => setCount((currentCount) => currentCount - 1)}
          />
        </View>
        <Text style={[styles.count, { color: colors.text }]}>{count}</Text>
        <View style={styles.counterButton}>
          <Button
            title="+"
            color="#666666"
            onPress={() => setCount((currentCount) => currentCount + 1)}
          />
        </View>
      </View>

      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.resetButton,
          { backgroundColor: pressed ? '#666666' : '#333333' },
        ]}
      >
        <Text style={styles.resetButtonText}>Reset Counter (Pressable)</Text>
      </Pressable>

      <View style={styles.darkModeRow}>
        <Text style={[styles.label, styles.darkModeLabel, { color: colors.text }]}>
          Dark Mode
        </Text>
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
          trackColor={{ false: '#D0D0D0', true: '#777777' }}
          thumbColor={isDarkMode ? '#FFFFFF' : '#F5F5F5'}
        />
      </View>

      <View style={styles.alertButton}>
        <Button
          title="SHOW ALERT"
          onPress={showAlert}
          color="#666666"
          accessibilityLabel="Show alert"
        />
      </View>

      <Text style={[styles.foodTitle, { color: colors.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <FlatList
        style={{ backgroundColor: colors.background }}
        data={favoriteFoods}
        renderItem={renderFood}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  listHeader: {
    paddingTop: 6,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 11,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
  },
  input: {
    height: 38,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: 14,
    marginBottom: 7,
  },
  greeting: {
    fontSize: 15,
    marginBottom: 9,
  },
  sectionLabel: {
    fontSize: 14,
    marginTop: 3,
    marginBottom: 3,
  },
  counterRow: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterButton: {
    width: 58,
  },
  count: {
    fontSize: 23,
    fontWeight: '700',
  },
  resetButton: {
    minHeight: 40,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  darkModeRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  darkModeLabel: {
    marginBottom: 0,
  },
  alertButton: {
    marginBottom: 14,
  },
  foodTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 7,
  },
  foodItem: {
    minHeight: 36,
    borderRadius: 4,
    paddingHorizontal: 10,
    marginBottom: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  foodNumber: {
    width: 26,
    fontSize: 14,
  },
  foodName: {
    fontSize: 14,
  },
});
