// src/mock/notifications.ts
import type { Notification } from '../types';

const mockNotifications: Notification[] = [
  { id: 1, message: '新しい通知1' },
  { id: 2, message: '新しい通知2' },
  { id: 3, message: '新しい通知3' },
];

// 疑似API関数
export const getNotifications = (): Promise<Notification[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockNotifications);
    }, 500); // 0.5秒遅延でAPIっぽくする
  });
};
