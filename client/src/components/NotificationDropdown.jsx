
import { useNotifications } from "../context/NotificationContext.jsx";
import NotificationItem from "./NotificationItem.jsx";

export default function NotificationDropdown({ onClose }) {
  const { state, dispatch } = useNotifications();
  const { notifications } = state;

  // Mark every notification as read
  const handleMarkAllRead = () => {
    dispatch({ type: "MARK_ALL_READ" });
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "calc(100% + 10px)",
        right: 0,
        width: "350px",
        maxHeight: "400px",
        overflowY: "auto",
        background: "#fff",
        color: "#333",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        zIndex: 100,
      }}
    >
      {/* Dropdown header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 16px",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <h3 style={{ margin: 0, fontSize: "1rem" }}>
          Notifications
        </h3>

        <button
          onClick={handleMarkAllRead}
          style={{
            border: "none",
            background: "none",
            color: "#2563eb",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
        >
          Mark all as read
        </button>
      </div>

      {/* Notification list */}
      {notifications.length === 0 ? (
        <p
          style={{
            padding: "20px",
            textAlign: "center",
            color: "#888",
          }}
        >
          No notifications yet.
        </p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onClose={onClose}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
