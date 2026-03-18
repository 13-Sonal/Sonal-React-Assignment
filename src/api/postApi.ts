import axios from "axios";
import type { Post } from "../types/post";

export const getPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts"
  );
  return data;
};