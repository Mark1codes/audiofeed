import { Audio } from "expo-av";
import { useRef } from "react";

export function useAudioManager() {
  const currentSound = useRef<Audio.Sound | null>(null);
  const currentPostId = useRef<string | null>(null);

  const play = async (postId: string, uri: string) => {
    // Stop previous audio if different post
    if (currentPostId.current && currentPostId.current !== postId) {
      await currentSound.current?.stopAsync();
      await currentSound.current?.unloadAsync();
      currentSound.current = null;
    }

    // Load and play new audio
    const { sound } = await Audio.Sound.createAsync({ uri });
    currentSound.current = sound;
    currentPostId.current = postId;
    await sound.playAsync();
  };

  const pause = async () => {
    await currentSound.current?.pauseAsync();
  };

  return { play, pause };
}
