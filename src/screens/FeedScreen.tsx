import React, { useState } from 'react';
import { FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, View, Text } from 'react-native';
import { PostCard } from '../components/PostCard';
import { AddPostForm } from '../components/AddPostForm';
import { INITIAL_POSTS } from '../data/staticPosts';
import { Post } from '../types';

export const FeedScreen = () => {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);

  const handleAddPost = (newPost: Post) => {
    setPosts(prev => [newPost, ...prev]);
  };

  const handleLike = (id: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleToggle = (id: string, field: "isCommented" | "isShared") => {
    setPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, [field]: !p[field] } : p))
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* Header stays outside so it never moves */}
      <View style={styles.header}>
        <Text style={styles.headerText}>🎵 Audio Feed</Text>
      </View>

      {/* KeyboardAvoidingView wraps ONLY the scrollable list + form */}
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onLike={() => handleLike(item.id)}
              onToggleComment={() => handleToggle(item.id, 'isCommented')}
              onToggleShare={() => handleToggle(item.id, 'isShared')}
            />
          )}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
        />

        <AddPostForm onAddPost={handleAddPost} />

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    alignItems: 'center',
  },
  headerText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 60,
  },
  keyboardAvoidingView: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  listContent: {
    paddingBottom: 20,
  },
});