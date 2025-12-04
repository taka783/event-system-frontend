// src/components/NotificationList.tsx
import React, { useEffect, useState } from 'react';
import type { Notification } from '../types';
import { getNotifications } from '../mock/notification';

const NotificationList: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    getNotifications().then((data: any) => setNotifications(data));
  }, []);

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {notifications.map((n) => (
        <li
          key={n.id}
          style={{
            padding: 12,
            marginBottom: 10,
            borderRadius: 4,
            backgroundColor: '#f0f0f0',
          }}
        >
          {n.message}
        </li>
      ))}
    </ul>
  );
};

export default NotificationList;
