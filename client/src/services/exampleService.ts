import { apiClient } from '../lib/apiClient';

export interface Message {
  id: string;
  text: string;
}

export async function fetchMessages() {
  return apiClient.get<Message[]>('/messages');
}
