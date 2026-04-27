import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Play, Pause } from 'lucide-react-native';
import { useAudioManager } from '../hooks/useAudioManager';

interface AudioPlayerProps {
  id: string;
  audioUri: string;
  audioName?: string;
  coverUri: string;
  isPlaying: boolean;
  onTogglePlay: (playing: boolean) => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  id,
  audioUri,
  coverUri,
  isPlaying,
  onTogglePlay,
}) => {
  const [isBuffering, setIsBuffering] = useState(false);
  const audioManager = useAudioManager();

  const handleTogglePlay = async () => {
    setIsBuffering(true);
    try {
      if (isPlaying) {
        // optimistic UI update
        onTogglePlay(false);
        await audioManager.pause();
      } else {
        // optimistic UI update so the icon switches immediately
        onTogglePlay(true);
        try {
          await audioManager.play(id, audioUri);
        } catch (err) {
          // revert optimistic state on error
          onTogglePlay(false);
          throw err;
        }
      }
    } catch (error) {
      console.error('Error toggling playback', error);
    } finally {
      setIsBuffering(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: coverUri }} style={styles.coverImage} />
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.playButton} onPress={handleTogglePlay}>
          {isBuffering ? (
            <ActivityIndicator color="#000" size="large" />
          ) : isPlaying ? (
            <Pause size={32} color="#000" fill="#000" />
          ) : (
            <Play size={32} color="#000" fill="#000" style={{ marginLeft: 4 }} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#1a1a1a',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
