import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ListItems from './components/ListItems';
// import CardItems from './components/CardItems';

export default function App() {
  return (
    <View style={styles.container}>
      <ListItems/>
      {/* <Text>List Items Example</Text> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
