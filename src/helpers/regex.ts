import emojiRegex from "emoji-regex";

export const removeEmoji = (text: string) => {
  try {
    // unicode aware regex SAFARI > 11.1
    const regexEmoji = emojiRegex();
    return text.replace(regexEmoji, "");
  } catch {
    const regexEmoji =
      /\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff]/g;
    return text.replace(regexEmoji, "");
  }
};
