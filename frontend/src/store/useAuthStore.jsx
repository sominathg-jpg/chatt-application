import { create } from "zustand";
import { persist } from "zustand/middleware";
import { io } from "socket.io-client";
import toast from "react-hot-toast";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      socket: null, // keep in memory, do not persist
      onlineUsers: {},
      // Login function
      login: (user, token) => {
        set({ user, token, isAuthenticated: true });
        get().connectSocket(user?._id);
      },

      // Logout function
      logout: () => {
        const socket = get().socket;
        if (socket) socket.disconnect();
        set({ user: null, token: null, isAuthenticated: false, socket: null });
        toast.error("Logged out and socket disconnected");
      },

      // Connect socket function
      connectSocket: (userId) => {
        const { socket } = get();
        if (socket && socket.connected) return;

        const newSocket = io("http://localhost:3000", {
          query: {
            userId: get().user.id,
          },
        });

        newSocket.on("connect", () => {
          toast.success("Socket connected");
          newSocket.emit("user-online", userId);
        });

        newSocket.on("disconnect", () => {
          toast.error("Socket disconnected");
        });

        set({ socket: newSocket });

        newSocket.on("onlineUsers", (users) => {
          console.log("🔥 Online users:", users);
          set({ onlineUsers: users }); // update state
        });
      },

      // Optional: manually disconnect socket
      disconnectSocket: () => {
        const socket = get().socket;
        if (socket) {
          socket.disconnect();
          set({ socket: null });
          toast.error("Socket disconnected manually");
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        // only persist serializable state
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
