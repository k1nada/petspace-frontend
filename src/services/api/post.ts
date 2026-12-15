import api from "@/config/axios";
import { uploadPhoto } from "@/services/api/upload";
import { PostsPage, Post, RepostResponse } from "@/types";

interface PostsPageParams {
  before?: string;
  limit?: number;
}

export const createPost = async (
  content: string,
  postwallId: string,
  image?: string,
): Promise<Post> => {
  const { data } = await api.post<Post>("/posts", {
    content,
    postwallId,
    image,
  });
  return data;
};

export const uploadPostPhoto = async (file: File): Promise<string> => {
  const photo = await uploadPhoto(file);
  return photo.url;
};

export const getPosts = async (
  postwallId: string,
  params: PostsPageParams = {},
): Promise<PostsPage> => {
  const { data } = await api.get<PostsPage>(`/posts/postwall/${postwallId}`, {
    params,
  });
  return data;
};

export const getFeed = async (
  username: string,
  params: PostsPageParams = {},
): Promise<PostsPage> => {
  const { data } = await api.get<PostsPage>(`/posts/feed/${username}`, {
    params,
  });
  return data;
};

export const deletePost = async (postId: string): Promise<void> => {
  await api.delete(`/posts/${postId}`);
};

export const repostPost = async (postId: string): Promise<RepostResponse> => {
  const { data } = await api.post<RepostResponse>(`/reposts/${postId}`);
  return data;
};

export const repostPhoto = async (photoId: string): Promise<RepostResponse> => {
  const { data } = await api.post<RepostResponse>(`/reposts/photo/${photoId}`);
  return data;
};

export const updatePost = async (
  postId: string,
  content: string,
): Promise<void> => {
  await api.put(`/posts/${postId}`, { content });
};
