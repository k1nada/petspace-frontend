export interface User {
  id: string;
  username: string;
  name: string;
  avatar?: string;
  country?: string;
  city?: string;
  breed?: string;
  isOnline?: boolean;
  lastSeen?: string;
  bio?: string;
  sex?: string;
  birthDate?: string;
  interests?: Interests;
  photos?: Photo[];
  avatarPhotos?: Photo[];
  friends?: Friend[];
  following?: string[];
  followers?: string[];
  sentRequests?: string[];
  achievements?: Achievements;
}

interface Interests {
  favoriteToys?: string;
  favoriteTreats?: string;
  favoriteActivities?: string;
  crimes?: string;
  guiltyHabits?: string;
  humans?: string;
}

export interface Friend {
  id: string;
  username: string;
  name: string;
  avatar?: string;
  breed?: string;
  isOnline?: boolean;
  lastSeen?: string;
}

export interface FriendRequest {
  id: string;
  from: User;
  to: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface FollowUser {
  id: string;
  username: string;
  name: string;
  avatar?: string;
  followersCount: number;
}

export type FollowListType = "followers" | "following";

export type FamilyRelation = "parent" | "child";

export interface FamilyMember {
  id: string;
  name: string;
  relation: FamilyRelation;
  avatar?: string;
  breed?: string;
  username?: string;
}

export type NewFamilyMember = Omit<FamilyMember, "id" | "relation">;

export interface Achievements {
  firstFriend?: boolean;
  firstPost?: boolean;
}

export interface BannerInfo extends User {
  postwallId?: string;
}

export interface Photo {
  id: string;
  publicId: string;
  createdAt: string;
  likesCount: number;
  liked: boolean;
  repostsCount?: number;
  reposted?: boolean;
  commentsCount?: number;
  comments?: Comment[];
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  likesCount: number;
  liked: boolean;
  comments?: Comment[];
  reposts?: number;
  reposted?: boolean;
  repostedBy?: {
    name: string;
    username: string;
    avatar?: string;
  };
  repostedAt?: string;
  photo?: SharedPhoto;
  createdAt: string;
}

export interface PostChanges {
  content?: string;
  liked?: boolean;
  likesCount?: number;
  reposted?: boolean;
  reposts?: number;
}

export interface RepostState {
  reposted: boolean;
  count: number;
  loading: boolean;
  onToggle: () => void;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  likesCount: number;
  liked: boolean;
  parent?: string | null;
  createdAt: string;
}

export interface SharedPost {
  id: string;
  content: string;
  image?: string;
  createdAt: string;
  user: User;
}

export interface SharedPhoto extends Photo {
  user: User;
}

export interface Message {
  id: string;
  roomId: string;
  text: string;
  createdAt: string;
  sender: User;
  post?: SharedPost | null;
  photo?: SharedPhoto | null;
  tempId?: string;
  status?: "sending" | "failed";
}

export interface PostsPage {
  posts: Post[];
  hasMore: boolean;
}

export interface MessagesPage {
  messages: Message[];
  hasMore: boolean;
}

export interface SendMessageAck {
  message?: Message;
  error?: { code: number; type: string };
}

export interface ConversationMessage {
  id: string;
  text: string;
  createdAt: string;
  hasPost?: boolean;
  hasPhoto?: boolean;
}

export interface ChatContact {
  id: string;
  username: string;
  name: string;
  avatar?: string;
  isOnline?: boolean;
  lastSeen?: string;
  lastMessage?: ConversationMessage;
  unreadCount?: number;
}

export interface MessageSearchResult {
  id: string;
  roomId: string;
  text: string;
  createdAt: string;
  partner: {
    id: string;
    username: string;
    name: string;
    avatar?: string;
  };
}

export interface SignUpData {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface SignInData {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    username: string;
    registrationCompleted: boolean;
  };
}

export interface Postwall {
  _id: string;
  user: string;
}

export interface LikeResponse {
  liked: boolean;
  count: number;
}

export interface RepostResponse {
  reposted: boolean;
  count: number;
}

export type NotificationType =
  | "like"
  | "comment"
  | "friendRequest"
  | "achievement";

interface NotificationUser {
  name: string;
  username: string;
  avatar?: string;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  user?: NotificationUser;
  createdAt: string;
  read: boolean;
}

export interface UserStatus {
  id: string;
  isOnline: boolean;
  lastSeen?: string;
}

export interface StatusChangeEvent {
  userId: string;
  isOnline: boolean;
  lastSeen: string | null;
}

export interface BreedGuess {
  breed: string;
  namePl: string | null;
  confidence: number;
}

export interface GenerationImage {
  url: string;
  breeds: BreedGuess[];
}

export interface Generation {
  id: string;
  mom: GenerationImage;
  dad: GenerationImage;
  puppy: GenerationImage;
  momWeight: number;
  createdAt: string;
}
