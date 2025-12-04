// src/pages/AdminUserPage.tsx
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { getUsers, addUser, deleteUser, getDepartments } from '../mock/users';
import type { User } from '../mock/users';
// src/pages/AdminUserPage.tsx の先頭付近
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  SelectChangeEvent,
} from '@mui/material';
import UserAddDialog from '../components/UserAddDialog';
import UserDeleteDialog from '../components/UserDeleteDialog';

type SortConfig = {
  key: keyof User;
  direction: 'asc' | 'desc';
};

const AdminUserPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [selectedDept, setSelectedDept] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // ← 追加: ダイアログ開閉用の状態
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteTargetUser, setDeleteTargetUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await getUsers();
    setUsers(data);
    setLoading(false);
  };

  const fetchDepartments = async () => {
    const depts = await getDepartments();
    setDepartments(depts);
  };

  useEffect(() => {
    fetchUsers();
    fetchDepartments();
  }, []);

  // 絞り込み
  // ← 追加: フィルターとソートを反映
  useEffect(() => {
    let data = [...users];
    if (selectedDept) data = data.filter((u) => u.department === selectedDept);
    if (sortConfig) {
      data.sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    setFilteredUsers(data);
  }, [users, selectedDept, sortConfig]);

  // ← 追加: ダイアログから呼ばれるユーザ登録処理
  const handleAddUser = async (
    name: string,
    email: string,
    department: string
  ) => {
    await addUser(name, email, department);
    setOpenAddDialog(false);
    fetchUsers();
    fetchDepartments();
  };

  // ← 追加: ダイアログから呼ばれるユーザ削除処理
  const handleDeleteUser = async () => {
    if (deleteTargetUser) {
      await deleteUser(deleteTargetUser.id);
      setOpenDeleteDialog(false);
      setDeleteTargetUser(null);
      fetchUsers();
    }
  };

  const handleSort = (key: keyof User) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'asc'
    ) {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header />
      <main
        style={{
          maxWidth: 900,
          margin: '40px auto',
          padding: 20,
          backgroundColor: '#fff',
          borderRadius: 8,
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        }}
      >
        <h2>管理者ユーザ一覧</h2>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <FormControl variant="outlined" size="small" sx={{ minWidth: 150 }}>
            <InputLabel id="department-filter-label">所属科名</InputLabel>
            <Select
              labelId="department-filter-label"
              value={selectedDept}
              label="所属科名"
              onChange={(e: SelectChangeEvent<string>) =>
                setSelectedDept(e.target.value)
              }
            >
              <MenuItem value="">
                <em>全て</em>
              </MenuItem>
              {departments.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpenAddDialog(true)}
          >
            ユーザ登録
          </Button>
        </div>

        {loading ? (
          <p>読み込み中...</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['id', 'name', 'email', 'department'].map((col) => (
                  <th
                    key={col}
                    onClick={() => handleSort(col as keyof User)}
                    style={{
                      borderBottom: '1px solid #ccc',
                      padding: 8,
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                  >
                    {col === 'id'
                      ? 'ID'
                      : col === 'name'
                      ? '名前'
                      : col === 'email'
                      ? 'メール'
                      : '所属科名'}
                    {sortConfig?.key === col
                      ? sortConfig.direction === 'asc'
                        ? ' ▲'
                        : ' ▼'
                      : ''}
                  </th>
                ))}
                <th style={{ borderBottom: '1px solid #ccc', padding: 8 }}>
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {user.id}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {user.name}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {user.email}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {user.department}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    <button
                      onClick={() => {
                        setDeleteTargetUser(user);
                        setOpenDeleteDialog(true);
                      }}
                      style={{
                        padding: '4px 8px',
                        backgroundColor: 'red',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 4,
                        cursor: 'pointer',
                      }}
                    >
                      削除
                    </button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 8 }}>
                    該当するユーザがいません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
        <UserAddDialog
          open={openAddDialog}
          onClose={() => setOpenAddDialog(false)}
          onAdd={handleAddUser}
        />
        <UserDeleteDialog
          open={openDeleteDialog}
          user={deleteTargetUser}
          onClose={() => setOpenDeleteDialog(false)}
          onDelete={handleDeleteUser}
        />
      </main>
    </div>
  );
};

export default AdminUserPage;
