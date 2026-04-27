export interface Post {
  id: string;
  username: string;
  caption: string;
  audioUri: string;
  audioName?: string;
  coverUri: string;
  likes: number;
  isLiked: boolean;
  isCommented: boolean;
  isShared: boolean;
}
