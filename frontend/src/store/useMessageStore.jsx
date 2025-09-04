import toast from "react-hot-toast";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAuthStore } from "./useAuthStore.jsx";
import axios from "axios";

export const useMessageStore = create(
  persist(
    (set, get) => ({
      users: [],
      messages: [],
      selectedUser: null,
      isUsersLoading: false,
      isMessagesLoading: false,

      // Fetch all other users
      getUsers: async () => {
        set({ isUsersLoading: true });

        const user = useAuthStore.getState().user;
        if (!user?.id) {
          console.error("User ID not found in store.");
          set({ isUsersLoading: false });
          return [];
        }

        try {
          const response = await axios.get(
            `http://localhost:3000/api/message/get-other-users/${user.id}`
          );
          set({ users: response.data.users || [] });
        } catch (error) {
          toast.error("Failed to fetch users");
        } finally {
          set({ isUsersLoading: false });
        }
      },

      // Fetch messages with a particular friend
      getMessage: async () => {
        set({ isMessagesLoading: true });

        const user = useAuthStore.getState().user;
        const { selectedUser } = get();

        if (!user?.id || !selectedUser?._id) {
          console.error("User ID or SelectedUser not found in store.");
          set({ isMessagesLoading: false });
          return [];
        }

        try {
          const res = await axios.post(
            `http://localhost:3000/api/message/get-perticular-friend-messages/${user.id}`,
            { receiverId: selectedUser._id }
          );
          set({ messages: res.data.messages || [] });
        } catch (error) {
          console.error("Failed to fetch messages:", error);
          toast.error("Failed to fetch messages");
        } finally {
          set({ isMessagesLoading: false });
        }
      },

      // Send message
      sendMessage: async (text) => {
        const { selectedUser, messages } = get();
        const user = useAuthStore.getState().user;

        if (!text.trim() || !selectedUser) return;

        try {
          const res = await axios.post(
            `http://localhost:3000/api/message/send-message/${user.id}`,
            {
              receiverId: selectedUser._id,
              message: text,
            }
          );

          if (res.status === 200) {
            // ✅ Use API returned message instead of plain text
            set({ messages: [...messages, res.data.message] });
          } else {
            toast.error("Failed to send message");
          }
        } catch (err) {
          console.error(err);
          toast.error("Failed to send message");
        }
      },

      // Select a user by ID and fetch messages
      setSelectedUser: async (userId) => {
        const { users, getMessage } = get();

        const foundUser = users.find((u) => u._id === userId);
        if (!foundUser) {
          toast.error("User not found");
          return;
        }

        set({ selectedUser: foundUser });

        await getMessage(userId);
      },

      // Subscribe to real-time messages
      subscribeToMessages: () => {
        const socket = useAuthStore.getState().socket;
        const { selectedUser } = get();

        if (!socket || !selectedUser) return;

        socket.on("newMessage", (newMessage) => {
          // Only append if it's from or to the selected user
          console.log(newMessage);
          if (
            newMessage.senderId === selectedUser._id ||
            newMessage.receiverId === selectedUser._id
          ) {
            set({ messages: [...get().messages, newMessage] });
          }
        });
      },

      // Unsubscribe from socket events
      unsubFromMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (socket) socket.off("newMessage");
      },
    }),
    { name: "message-storage" }
  )
);
