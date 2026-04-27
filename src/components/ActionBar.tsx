import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Heart, MessageCircle, Share2 } from 'lucide-react-native';

interface ActionBarProps {
  likes: number;
  isLiked: boolean;
  isCommented: boolean;
  isShared: boolean;
  onLike: () => void;
  onToggleComment: () => void;
  onToggleShare: () => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  likes,
  isLiked,
  isCommented,
  isShared,
  onLike,
  onToggleComment,
  onToggleShare,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.actionButton} onPress={onLike}>
        <Heart
          size={24}
          color={isLiked ? '#e74c3c' : '#ffffff'}
          fill={isLiked ? '#e74c3c' : 'transparent'}
        />
        <Text style={[styles.actionText, isLiked && styles.likedText]}>{likes}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} onPress={onToggleComment}>
        <MessageCircle 
          size={24} 
          color={isCommented ? '#3498db' : '#ffffff'} 
          fill={isCommented ? '#3498db' : 'transparent'}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} onPress={onToggleShare}>
        <Share2 
          size={24} 
          color={isShared ? '#2ecc71' : '#ffffff'} 
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  actionText: {
    color: '#ffffff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  likedText: {
    color: '#e74c3c',
  },
});
