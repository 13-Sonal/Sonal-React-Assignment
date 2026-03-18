import axios from "axios";
import type { User } from "../types/user" 

const API_URL = "http://localhost:3000/users";

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get(API_URL)
  return res.data;
};

export const getUserById = async (id: string): Promise<User> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};


export const createUser = async (user: Omit<User, "id">) => {
  const res = await axios.post(API_URL, { user });
  return res.data;
};

export const updateUser = async (
  id: string,
  user: Omit<User, "id">
) => {
  const res = await axios.put(`${API_URL}/${id}`, { user });
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};