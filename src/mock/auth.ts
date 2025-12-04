// src/mock/auth.ts
export interface LoginResponse {
  success: boolean;
  username?: string;
  message?: string;
}

// 簡単なモックユーザー
const mockUsers = [
  { username: 'a', password: 'a' },
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' },
];

// 疑似ログインAPI
export const loginApi = (
  username: string,
  password: string
): Promise<LoginResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        resolve({ success: true, username: user.username });
      } else {
        resolve({
          success: false,
          message: 'ユーザー名またはパスワードが間違っています',
        });
      }
    }, 500); // 0.5秒遅延でAPIっぽく
  });
};
