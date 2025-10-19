import { useState, useLayoutEffect } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Text,
  Image,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { COLORS } from "../constants";

export const EditWord = ({ route, myWords, setMyWords }) => {
  const { item } = route.params;
  const [wordFields, setWordFields] = useState({
    phonetics: item?.phonetics || "",
    partOfSpeech: item?.partOfSpeech || "",
    meaning: item?.meaning || "",
  });
  const navigation = useNavigation();

  useLayoutEffect(() => {
    if (item?.word) {
      navigation.setOptions({ title: `Editing word ${item.word}` });
    } else {
      navigation.setOptions({ title: "Editing word" });
    }
  }, [item?.word, navigation]);

  const onChangeField = (fieldName) => (value) => {
    setWordFields((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSave = () => {
    if (
      !wordFields.phonetics ||
      !wordFields.partOfSpeech ||
      !wordFields.meaning
    )
      return;

    const updatedWord = {
      ...item,
      phonetics: wordFields.phonetics,
      partOfSpeech: wordFields.partOfSpeech,
      meaning: wordFields.meaning,
    };
    setMyWords((prev) =>
      prev.map((w) => (w.word === updatedWord.word ? updatedWord : w))
    );
    navigation.goBack(); //to allwords
  };

  return (
    <>
      <Image
        style={{
          marginTop: 100,
          marginBottom: 30,
          width: "20%",
          height: undefined,
          aspectRatio: 1,
          alignSelf: "center",
          resizeMode: "contain",
        }}
        source={require("../assets/edit.png")}
      />

      {item && (
        <View style={styles.receivedInfoContainer}>
          <View style={{ flexDirection: "row", alignItems: "baseline" }}>
            <Text style={styles.word}>{item.word}</Text>

            {/* Sound */}
            {item.audio && (
              <Pressable
                style={styles.playPressable}
                onPress={() => playSound(item.audio)}
              >
                <Ionicons
                  name="volume-medium-outline"
                  size={28}
                  color={COLORS.primary900}
                />
              </Pressable>
            )}
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              justifyContent: "space-between",
            }}
          >
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Phonetics</Text>
              <TextInput
                style={styles.input}
                onChangeText={onChangeField("phonetics")}
                value={wordFields.phonetics}
                placeholderTextColor={COLORS.grey600}
                returnKeyType="done"
              />
            </View>

            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>part of speech</Text>
              <TextInput
                style={styles.input}
                onChangeText={onChangeField("partOfSpeech")}
                value={wordFields.partOfSpeech}
                placeholderTextColor={COLORS.grey600}
                returnKeyType="done"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Meaning</Text>
            <TextInput
              style={styles.input}
              onChangeText={onChangeField("meaning")}
              value={wordFields.meaning}
              placeholderTextColor={COLORS.grey600}
              returnKeyType="done"
            />
          </View>
          <View style={styles.receivedInfoContainer}>
            <Pressable style={styles.buttonContainer} onPress={handleSave}>
              <Text style={{ fontSize: 24, color: COLORS.white }}>Save</Text>
            </Pressable>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    fontSize: 18,
    borderColor: COLORS.primary200,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    color: COLORS.black,
  },
  label: {
    fontSize: 12,
    color: COLORS.grey600,
    marginBottom: 4,
  },
  inputContainer: {
    marginHorizontal: 12,
  },
  receivedInfoContainer: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    fontSize: 32,
  },
  word: {
    fontSize: 32,
    paddingHorizontal: 10,
    color: COLORS.black,
  },
  phonetics: {
    fontSize: 20,
    paddingHorizontal: 10,
    color: COLORS.black,
  },
  partOfSpeech: {
    fontSize: 20,
    paddingHorizontal: 10,
    color: COLORS.black,
  },
  meaning: {
    fontSize: 16,
    padding: 13,
    color: COLORS.black,
  },
  buttonContainer: {
    borderRadius: 5,
    backgroundColor: COLORS.primary900,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  backPressable: {
    position: "absolute",
    width: 60,
    borderRadius: 30,
    aspectRatio: 1,
    top: "2%",
    left: "2%",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  playPressable: {
    marginHorizontal: 20,
  },
});
