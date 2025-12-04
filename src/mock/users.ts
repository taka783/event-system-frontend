// src/mock/users.ts
export interface User {
  id: number;
  name: string;
  email: string;
  department: string; // 追加
}

let users: User[] = [
  { id: 1, name: 'admin1', email: 'admin1@example.com', department: 'A科' },
  { id: 2, name: 'admin2', email: 'admin2@example.com', department: 'B科' },
  { id: 3, name: 'admin3', email: 'admin3@example.com', department: 'A科' },
  { id: 4, name: 'admin4', email: 'admin4@example.com', department: 'C科' },
  { id: 5, name: 'admin5', email: 'admin5@example.com', department: 'D科' },
  { id: 6, name: 'admin6', email: 'admin6@example.com', department: 'B科' },
];

// モックで全ユーザ取得
export const getUsers = (): Promise<User[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...users]), 300);
  });
};

// ユーザ追加
export const addUser = (
  name: string,
  email: string,
  department: string
): Promise<User> => {
  return new Promise((resolve) => {
    const newUser: User = {
      id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
      name,
      email,
      department,
    };
    users.push(newUser);
    setTimeout(() => resolve(newUser), 300);
  });
};

// ユーザ削除
export const deleteUser = (id: number): Promise<void> => {
  return new Promise((resolve) => {
    users = users.filter((u) => u.id !== id);
    setTimeout(() => resolve(), 300);
  });
};

// 所属科名一覧（コンボボックス用）
export const getDepartments = (): Promise<string[]> => {
  const departments = Array.from(new Set(users.map((u) => u.department)));
  return Promise.resolve(departments);
};
