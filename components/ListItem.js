import { View, StyleSheet, Pressable, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { COLORS } from "../constants";

// playsonugn

import React from "react";

export const ListItem = ({ item, onDelete, onPress }) => {
  return (
    <View style={styles.item}>
      <Pressable onPress={() => console.log("Play sound")}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="play-circle-outline"
            size={24}
            color={COLORS.primary900}
          />
        </View>
      </Pressable>

      <Pressable style={styles.textContainer} onPress={onPress}>
        <Text style={styles.title}>{item.word}</Text>
        <Text style={styles.definition}>{item.meaning}</Text>
      </Pressable>

      <Pressable
        style={styles.iconContainer}
        onPress={() => onDelete(item.word)}
      >
        <Ionicons name="trash-outline" size={22} color={COLORS.secondary800} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    zIndex: -10,
    backgroundColor: COLORS.white,
    flexDirection: "row",
    marginVertical: 6,
    marginHorizontal: 5,
    alignItems: "center",
    paddingHorizontal: 5,
    borderRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.black,
  },
  definition: {
    fontSize: 16,
    color: COLORS.black,
  },
  iconContainer: {
    padding: 3,
    borderRadius: 20,
  },
  textContainer: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 5,
  },
});
