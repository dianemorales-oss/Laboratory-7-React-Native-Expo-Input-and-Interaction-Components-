# Laboratory 7 Answers

## Q1. What is the difference between Button and Pressable? When would you choose Pressable?

`Button` is a simple built-in button with platform styling and limited appearance options. `Pressable` is more customizable and lets you change its style while it is being pressed. I would choose `Pressable` when I need a custom button design or a pressed effect.

## Q2. When would you use FlatList instead of ScrollView?

I would use `FlatList` to display a list, especially when it may contain many items. It renders list items efficiently and provides features such as `renderItem` and `keyExtractor`. `ScrollView` is suitable for a small amount of fixed content.

## Q3. Why does TextInput use onChangeText instead of onChange with event.target.value?

React Native `TextInput` passes the updated text directly to `onChangeText`. This makes it easy to store the text in state without reading it from a web-style `event.target.value`.