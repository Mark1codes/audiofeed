import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  Alert,
  Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { ImagePlus, Music, Send } from 'lucide-react-native';
import { Post } from '../types';

interface AddPostFormProps {
  onAddPost: (post: Post) => void;
}

export const AddPostForm: React.FC<AddPostFormProps> = ({ onAddPost }) => {
  const [caption, setCaption] = useState('');
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [audioName, setAudioName] = useState<string | null>(null);
  const [coverUri, setCoverUri] = useState<string | null>(null);

  const pickAudio = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets.length > 0) {
        setAudioUri(result.assets[0].uri);
        const name = result.assets[0].name ?? result.assets[0].uri.split('/').pop() ?? 'Unknown';
        // Strip extension for a cleaner label
        setAudioName(name.replace(/\.[^.]+$/, ''));
      }
    } catch (err) {
      console.error('Error picking audio', err);
      Alert.alert('Error', 'Failed to pick audio file');
    }
  };

  const pickCover = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });
      if (!result.canceled && result.assets.length > 0) {
        setCoverUri(result.assets[0].uri);
      }
    } catch (err) {
      console.error('Error picking image', err);
      Alert.alert('Error', 'Failed to pick image file');
    }
  };

  const handleSubmit = () => {
    if (!audioUri || !coverUri) {
      Alert.alert('Missing files', 'Please select both an audio file and a cover image.');
      return;
    }
    const newPost: Post = {
      id: Date.now().toString(),
      username: '@new_user',
      audioUri,
      audioName: audioName ?? undefined,
      coverUri: coverUri,
      caption,
      likes: 0,
      isLiked: false,
      isCommented: false,
      isShared: false,
    };
    onAddPost(newPost);
    setCaption('');
    setAudioUri(null);
    setAudioName(null);
    setCoverUri(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a caption..."
          placeholderTextColor="#888"
          value={caption}
          onChangeText={setCaption}
          returnKeyType="send"
          onSubmitEditing={handleSubmit}
          blurOnSubmit={true}
        />
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Send size={24} color="#1DB954" />
        </TouchableOpacity>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={pickAudio}>
          <Music size={20} color={audioUri ? '#1DB954' : '#fff'} />
          <Text style={[styles.actionText, audioUri && styles.activeText]}>
            {audioUri ? 'Audio Added' : 'Pick Audio'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={pickCover}>
          {coverUri ? (
            <Image source={{ uri: coverUri }} style={styles.previewImage} />
          ) : (
            <ImagePlus size={20} color="#fff" />
          )}
          <Text style={[styles.actionText, coverUri && styles.activeText]}>
            {coverUri ? 'Cover Added' : 'Pick Cover'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'android' ? 16 : 12,
    borderTopWidth: 1,
    borderColor: '#333',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    fontSize: 16,
  },
  submitBtn: {
    padding: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 43,
  },
  actionText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  activeText: {
    color: '#1DB954',
  },
  previewImage: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
});