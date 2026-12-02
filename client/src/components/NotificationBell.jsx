
import { useState, useRef, useEffect } from "react";
import { useNotifications } from "../context/NotificationContext.jsx";
import NotificationDropdown from "./NotificationDropdown.jsx";

// TODO Task 2: Add unread badge
// TODO Task 3: Add click-outside dropdown
//
// Steps:
// 1. Read `unreadCount` from useNotifications().state
// 2. Add a useState for `open` (boolean)
// 3. Add a useRef on the outer container div
// 4. Render the badge ONLY when unreadCount > 0 (conditional render, not CSS hide)
//    Cap at 99+: {unreadCount > 99 ? "99+" : unreadCount}
//    Add aria-label to the button: `Notifications, ${unreadCount} unread`
// 5. Add useEffect that runs when `open` is true:
//    - add document mousedown listener
//    - close when !containerRef.current.contains(e.target)
//    - return cleanup: remove the listener
// 6. When open, render <NotificationDropdown onClose={() => setOpen(false)} />

export default function NotificationBell() {
  // TODO: implement badge and click-outside dropdown

  const { state } = useNotifications();
  const { unreadCount } = state;

  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      style={{ position: "relative" }}
    >
      <button
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "1.3rem",
          color: "#fff",
        }}
        aria-label={`Notifications, ${unreadCount} unread`}
        onClick={() => setOpen((prev) => !prev)}
      >
        🔔
      </button>

      {/* badge goes here */}
      {unreadCount > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-5px",
            right: "-5px",
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "0.7rem",
            fontWeight: "bold",
          }}
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}

      {/* dropdown goes here */}
      {open && (
        <NotificationDropdown onClose={() => setOpen(false)} />
      )}
    </div>
  );
}
