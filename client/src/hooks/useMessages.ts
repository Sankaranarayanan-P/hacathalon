import { useQuery } from '@tanstack/react-query';
import { fetchMessages } from '../services/exampleService';

export function useMessages() {
  return useQuery({ queryKey: ['messages'], queryFn: fetchMessages });
}
