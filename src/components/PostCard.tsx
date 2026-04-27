import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { AudioPlayer } from './AudioPlayer';
import { ActionBar } from './ActionBar';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onLike: () => void;
  onToggleComment: () => void;
  onToggleShare: () => void;
}

const BADGE_WIDTH = 130;

const MusicBadge: React.FC<{ name: string; isPlaying: boolean }> = ({ name, isPlaying }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);
  const label = `  ♪  ${name}  `;

  useEffect(() => {
    if (isPlaying) {
      // Start scrolling from current position
      loopRef.current = Animated.loop(
        Animated.sequence([
          Animated.timing(scrollX, {
            toValue: -BADGE_WIDTH,
            duration: 4000,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          Animated.timing(scrollX, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );
      loopRef.current.start();
    } else {
      // Stop and reset to start
      loopRef.current?.stop();
      Animated.timing(scrollX, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }

    return () => {
      loopRef.current?.stop();
    };
  }, [isPlaying]);

  return (
    <View style={styles.badgeClip}>
      <Animated.Text
        style={[styles.badgeText, { transform: [{ translateX: scrollX }] }]}
        numberOfLines={1}
      >
        {label}{label}
      </Animated.Text>
    </View>
  );
};

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onToggleComment,
  onToggleShare,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.username}>{post.username}</Text>
      </View>

      {/* Caption row: text on the left, scrolling music name on the right */}
      <View style={styles.captionRow}>
        <Text style={styles.captionText} numberOfLines={2}>
          {post.caption}
        </Text>
        {post.audioName ? (
          <MusicBadge name={post.audioName} isPlaying={isPlaying} />
        ) : null}
      </View>

      <AudioPlayer
        id={post.id}
        audioUri={post.audioUri}
        audioName={post.audioName}
        coverUri={post.coverUri}
        isPlaying={isPlaying}
        onTogglePlay={setIsPlaying}
      />

      <ActionBar
        likes={post.likes}
        isLiked={post.isLiked}
        isCommented={post.isCommented}
        isShared={post.isShared}
        onLike={onLike}
        onToggleComment={onToggleComment}
        onToggleShare={onToggleShare}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    marginBottom: 20,
  },
  header: {
    padding: 12,
  },
  username: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  captionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    paddingRight: 20,
    paddingBottom: 12,
    gap: 10,
  },
  captionText: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
  },
 
  badgeClip: {
    width: BADGE_WIDTH,
    overflow: 'visible',
    flexShrink: 0,
    marginRight: 50,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    width: BADGE_WIDTH * 2,
  },
});
