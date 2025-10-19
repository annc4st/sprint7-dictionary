import axios from "axios";

import { BASE_URL } from "../constants";

export async function getWordInfo(word) {
  //   try {
  const response = await axios.get(`${BASE_URL}/${word}`);
  console.log("Response data:", response.data);
  const wordInfo = response.data[0];

  return {
    word: wordInfo.word,
    phonetics: wordInfo.phonetics[0]?.text,
    audio: wordInfo.phonetics[0]?.audio,
    partOfSpeech: wordInfo.meanings[0]?.partOfSpeech,
    meaning: wordInfo.meanings[0]?.definitions[0].definition,
  };
  //   } catch (error) {
  //     // return {
  //     //   partOfSpeech: error.response?.data.title,
  //     //   meaning: error.response.data?.message,
  //     // };
  //     console.error("Error fetching word info:", error);
  //     throw error;
  //   }
}

export async function getWordInfoMock(word) {
  return {
    word,
    phonetics: "/test/",
    partOfSpeech: "noun",
    meaning: "This is a mocked meaning.",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  };
}

export async function getWordInfoSafe(word) {
  try {
    return await getWordInfo(word);
  } catch (error) {
    console.warn("Real API failed, returning mock...");
    return await getWordInfoMock(word);
  }
}
