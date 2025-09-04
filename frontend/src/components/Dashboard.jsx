import React, { useEffect, useState } from "react";
import { useMessageStore } from "../store/useMessageStore.jsx";
import { useAuthStore } from "../store/useAuthStore.jsx";
import ChatArea from "./ChatArea.jsx";
import { FiMenu, FiX } from "react-icons/fi";

function Dashboard() {
  const {
    users,
    selectedUser,
    isUsersLoading,
    getUsers,
    setSelectedUser,
    subscribeToMessages,
    unsubFromMessages,
  } = useMessageStore();

  const { user, onlineUsers, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    getUsers();
    subscribeToMessages();
    return () => unsubFromMessages();
  }, [getUsers, selectedUser]);

  const onlineArr = Array.isArray(onlineUsers)
    ? onlineUsers
    : onlineUsers && typeof onlineUsers === "object"
    ? Object.keys(onlineUsers)
    : [];

  return (
    <main className="flex min-h-screen bg-gray-100">
      {/* Sidebar Overlay for small screens */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <nav
        className={`bg-white shadow-md w-72 h-screen p-4 md:p-6 flex flex-col overflow-auto fixed md:relative z-30 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Close Button for small screens */}
        <div className="flex justify-end mb-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-600 hover:text-gray-800"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Profile Section */}
        <div className="flex items-center mb-6">
          <div className="relative">
            <img
              src={user?.profile || "https://readymadeui.com/profile_2.webp"}
              alt="Profile"
              className="w-12 h-12 rounded-full border-2 border-gray-300"
            />
            <span className="h-3 w-3 rounded-full bg-green-600 block absolute bottom-1 right-0"></span>
          </div>
          <div className="ml-4">
            <p className="text-xs text-gray-500">Hello</p>
            <h6 className="text-sm text-gray-800 font-medium">
              {user?.name || "Select a User"}
            </h6>
          </div>
        </div>

        <hr className="border-gray-300 mb-4" />

        {/* Users List */}
        <div className="flex-1 overflow-y-auto">
          <h6 className="text-sm font-medium text-gray-600 mb-4">Friends</h6>
          {isUsersLoading ? (
            <p className="text-gray-400 text-sm">Loading users...</p>
          ) : (
            <ul className="space-y-3">
              {users.map((u) => {
                const isOnline =
                  Array.isArray(onlineUsers) && onlineUsers.includes(u._id);

                return (
                  <li
                    key={u._id}
                    onClick={() => {
                      setSelectedUser(u._id);
                      setSidebarOpen(false);
                    }}
                    className={`flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100 ${
                      selectedUser?._id === u._id ? "bg-gray-200" : ""
                    }`}
                  >
                    <span className="relative inline-block mr-3">
                      <img
                        src={u.avatar || "https://readymadeui.com/profile.webp"}
                        alt={u.name}
                        className="w-10 h-10 rounded-full border-2 border-gray-300"
                      />
                      <span
                        className={`h-3 w-3 rounded-full absolute top-1 right-0 ${
                          isOnline ? "bg-green-600" : "bg-gray-400"
                        }`}
                      ></span>
                    </span>
                    <span className="text-sm text-gray-800 font-medium">
                      {u.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <hr className="border-gray-300 my-4" />
        <div>
          <button
            onClick={logout}
            className="bg-red-500 w-full py-2 rounded-lg text-white font-medium hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col md:ml-0 ml-0">
        {/* Hamburger for small screens */}
        <div className="md:hidden flex items-center p-2 bg-white shadow-sm fixed w-full z-10">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-600 hover:text-gray-800"
          >
            <FiMenu size={24} />
          </button>
          <h2 className="ml-4 text-gray-800 font-medium truncate">
            {selectedUser?.name || "Select a User"}
          </h2>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 mt-12 md:mt-0 overflow-y-auto">
          <ChatArea />
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
