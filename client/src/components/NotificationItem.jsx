
import { useMutation } from "@tanstack/react-query";
import { useNotifications } from "../context/NotificationContext.jsx";
import apiClient from "../services/apiClient.js";

// TODO Task 4: Implement optimistic mark-as-read
export default function NotificationItem({ notification, onClose }) {
  const { dispatch } = useNotifications();

  const { mutate: markRead } = useMutation({
    // Send PATCH request to mark notification as read
    mutationFn: (id) =>
      apiClient.patch(`/api/notifications/${id}/read`),

    // Update UI immediately before the API request completes
    onMutate: (id) => {
      dispatch({ type: "MARK_READ", payload: id });
    },

    // If API request fails, roll back the local change
    onError: async (error) => {
  console.error("Failed to mark notification as read:", error);

  try {
    const response = await apiClient.get("/api/notifications");

    dispatch({
      type: "LOAD_NOTIFICATIONS",
      payload: response.data,
    });
  } catch (fetchError) {
    console.error("Failed to reload notifications:", fetchError);
  }
},
  });

  const handleClick = () => {
    if (!notification.isRead) {
      markRead(notification.id);
    }

    onClose();
  };

  return (
    <li
      onClick={handleClick}
      style={{
        padding: "12px 16px",
        borderBottom: "1px solid #eee",
        cursor: "pointer",
        background: notification.isRead ? "#fff" : "#eff6ff",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {!notification.isRead && (
        <span
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#2563eb",
            flexShrink: 0,
          }}
        />
      )}

      <div>
        <p style={{ margin: 0, fontSize: "0.9rem" }}>
          {notification.message}
        </p>

        <small style={{ color: "#888" }}>
          {notification.timestamp
            ? new Date(notification.timestamp).toLocaleString()
            : ""}
        </small>
      </div>
    </li>
  );
}
