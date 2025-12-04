// src/components/NotificationList.tsx
import React, { useEffect, useState } from 'react';
import type { Notification } from '../types';
import { getNotifications } from '../mock/notification';

const NotificationList: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // モックAPI呼び出し
    getNotifications().then((data) => setNotifications(data));
  }, []);

  return (
    <ul>
      {notifications.map((n) => (
        <li key={n.id}>{n.message}</li>
      ))}
    </ul>
  );
};

export default NotificationList;
