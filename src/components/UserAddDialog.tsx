// src/components/UserAddDialog.tsx
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material';

type Props = {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string, email: string, department: string) => void;
};

const UserAddDialog: React.FC<Props> = ({ open, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');

  const handleAdd = () => {
    onAdd(name, email, department);
    setName('');
    setEmail('');
    setDepartment('');
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>ユーザ登録</DialogTitle>
      <DialogContent
        sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}
      >
        <TextField
          label="名前"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
        <TextField
          label="メール"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
        />
        <TextField
          label="所属科名"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>キャンセル</Button>
        <Button onClick={handleAdd} variant="contained" color="primary">
          登録
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserAddDialog;
