
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = '/api/chats';

const fetchChats = async (userId) => {
    if (!userId) return [];
    const { data } = await axios.get(`${API_URL}?userId=${userId}`);
    return data;
};

const initiateChat = async (payload) => {
    const { data } = await axios.post(`${API_URL}/initiate`, payload);
    return data;
};

const fetchMessages = async (chatId) => {
    if (!chatId) return [];
    const { data } = await axios.get(`${API_URL}/${chatId}/messages`);
    return data;
};

const fetchAdminId = async () => {
    const { data } = await axios.get(`${API_URL}/admin-id`);
    return data;
};

export const useAdminId = () => {
    return useQuery({
        queryKey: ['admin_id'],
        queryFn: fetchAdminId,
        staleTime: Infinity, // Admin ID shouldn't change
    });
};

export const useChats = (userId) => {
    return useQuery({
        queryKey: ['chats', userId],
        queryFn: () => fetchChats(userId),
        enabled: !!userId,
        staleTime: 5 * 60 * 1000,
    });
};

export const useInitiateChat = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: initiateChat,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['chats'] });
        },
    });
};

const fetchAllChats = async () => {
    const { data } = await axios.get(`${API_URL}/all`);
    return data;
};

export const useAllChats = () => {
    return useQuery({
        queryKey: ['all_chats'],
        queryFn: fetchAllChats,
        staleTime: 5 * 60 * 1000,
    });
};

export const useMessages = (chatId) => {
    return useQuery({
        queryKey: ['messages', chatId],
        queryFn: () => fetchMessages(chatId),
        enabled: !!chatId,
        staleTime: 0, // Messages should be fresh
    });
};
