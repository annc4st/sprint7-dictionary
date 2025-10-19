import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import { AllWords } from "./screens/AllWords";
import { AddWord } from "./screens/AddWord";
import { EditWord } from "./screens/EditWord";

export default function App() {
  const [myWords, setMyWords] = useState([]);
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="AllWords">
          <Stack.Screen name="AllWords">
            {(props) => (
              <AllWords {...props} myWords={myWords} setMyWords={setMyWords} />
            )}
          </Stack.Screen>
          <Stack.Screen name="AddWord">
            {(props) => (
              <AddWord {...props} myWords={myWords} setMyWords={setMyWords} />
            )}
          </Stack.Screen>
          <Stack.Screen name="EditWord">
            {(props) => (
              <EditWord {...props} myWords={myWords} setMyWords={setMyWords} />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
