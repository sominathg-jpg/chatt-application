import axios from "axios";

/**
 * Fetches all users from the API, excluding the current user.
 * @returns {Promise<Array>} A promise that resolves to an array of user objects, or an empty array on error.
 */
export const getAllUsers = async () => {
  const userId = localStorage.getItem("currentUserId");

  if (!userId) {
    console.error("User ID not found in localStorage.");
    return [];
  }

  try {
    const response = await axios.get(
      `http://localhost:3000/api/message/get-other-users/${userId}`
    );
    // The API response data is expected to contain a 'users' array.
    const users = response.data.users || [];
    return users;
  } catch (error) {
    console.error("Failed to fetch users:", error);
    // Return an empty array to gracefully handle the error and prevent a crash.
    return [];
  }
};
const [preview, setPreview] = useState(user.profile); // local preview of selected image
const fileInputRef = useRef(null);

const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  try {
    // Show preview immediately
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    const updateUrl = ``;

    // Prepare form data
    const formData = new FormData();
    formData.append("profile_pic", file);

    // Send PUT request with formData
    const res = await axios.put(
      `http://localhost:3000/api/auth/upate-profile/${user.id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("✅ Update response:", res.data);

    // Update Zustand store with new avatar
    useAuthStore.getState().login(
      { ...user, avatar: res.data.updatedUser.avatar }, // backend sends updated user
      useAuthStore.getState().token
    );

    toast.success("Profile updated");
  } catch (err) {
    console.error("🚨 Error uploading profile picture:", err);
    toast.error("Failed to update profile");
  }
};
