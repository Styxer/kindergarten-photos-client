import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5264/api' });

export interface Group { id: string; name: string; icon?: string; }
export interface Photo { id: string; url: string; createdTime?: string; width: number; height: number; }
export interface ChildProfile { collectionId: string; personId: string; name: string; }

export const validateToken = (accessToken: string) =>
  api.post('/auth/validate', { accessToken });

export const getGroups = (accessToken: string) =>
  api.get<Group[]>('/groups', { params: { accessToken } });

export const getGroupPhotos = (accessToken: string, groupId: string) =>
  api.get<Photo[]>(`/groups/${groupId}/photos`, { params: { accessToken } });

export const registerChild = (name: string, referencePhotoUrls: string[]) =>
  api.post<ChildProfile>('/children/register', { name, referencePhotoUrls });

export const filterPhotos = (accessToken: string, groupId: string, childFaceGroupId: string) =>
  api.post<Photo[]>('/children/filter-photos', { accessToken, groupId, childFaceGroupId });
