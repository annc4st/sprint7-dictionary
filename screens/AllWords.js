import React, { useState, useEffect, use } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Image,
  Pressable,
  Text,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ListItem } from "../components/ListItem";
import { COLORS } from "../constants";

export const AllWords = ({ route, myWords, setMyWords }) => {
  //   const [myWords, setMyWords] = useState([]); // > to App.js
  const navigation = useNavigation();
  const wordData = route?.params?.wordData;

  function DeleteWord(wordToDelete) {
    setMyWords((prev) => prev.filter((item) => item.word != wordToDelete));
  }

  useEffect(() => {
    if (route?.params?.wordData) {
      setMyWords((prev) => {
        const exists = prev.some((w) => w.word === route.params.wordData.word);
        return exists ? prev : [...prev, route.params.wordData];
      });

      // Clear route param
      navigation.setParams({ wordData: undefined });
    }
  }, [route.params?.wordData]);

  return (
    <>
      <Pressable
        style={styles.addPressable}
        onPress={() => navigation.navigate("AddWord")}
      >
        <Ionicons name="add-outline" size={46} color={COLORS.white} />
      </Pressable>

      <View style={{ flex: 2 }}>
        <FlatList
          data={myWords}
          renderItem={({ item }) => (
            <ListItem
              item={item}
              onDelete={() => DeleteWord(item.word)}
              onPress={() => navigation.navigate("EditWord", { item })}
            />
          )}
          keyExtractor={(item) => item.word}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.textEmpty}>No words yet</Text>
            </View>
          }
          ListHeaderComponent={
            <View style={styles.imageContainer}>
              <Image
                style={styles.image}
                source={require("../assets/cartoon-squirrel-mike-sm.png")}
              />
            </View>
          }
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: 220,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    zIndex: 10,
  },
  addPressable: {
    position: "absolute",
    width: 60,
    borderRadius: 30,
    aspectRatio: 1,
    top: 210,
    right: "10%",
    backgroundColor: COLORS.primary900,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    elevation: 5,
  },
  image: {
    width: "45%",
    height: undefined,
    aspectRatio: 1,
    alignSelf: "center",
    resizeMode: "contain",
  },
  empty: {
    height: 300,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  textEmpty: {
    fontSize: 40,
    color: COLORS.primary200,
  },
});
