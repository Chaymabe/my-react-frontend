// src/Components/Notifications.tsx
import React, { useState, useEffect } from "react";
import { FiBell } from "react-icons/fi";
import "./Notifications.css";

interface Notification {
  id: number;
  message: string;
  time: string;
  read: boolean;
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Simuler des notifications reçues depuis un backend
  useEffect(() => {
    // Exemple de notification venant d'une commande
    const exampleNotifications: Notification[] = [
      { id: 1, message: "Nouvelle commande reçue: #1234", time: "il y a 2 min", read: false },
      { id: 2, message: "Nouvelle commande reçue: #1235", time: "il y a 5 min", read: false },
    ];
    setNotifications(exampleNotifications);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const toggleDropdown = () => setIsOpen(!isOpen);

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="notifications-container">
      <div className="bell-icon" onClick={toggleDropdown}>
        <FiBell />
        {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </div>

      {isOpen && (
        <div className="notifications-dropdown">
          {notifications.length === 0 && <div className="notification-item">Aucune notification</div>}
          {notifications.map(n => (
            <div
              key={n.id}
              className={`notification-item ${n.read ? "" : "unread"}`}
              onClick={() => markAsRead(n.id)}
            >
              <span>{n.message}</span>
              <span className="time">{n.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
