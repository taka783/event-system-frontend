// src/components/UserDeleteDialog.tsx
import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import { User } from '../mock/users';

type Props = {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onDelete: () => void;
};

const UserDeleteDialog: React.FC<Props> = ({
  open,
  user,
  onClose,
  onDelete,
}) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>ユーザ削除</DialogTitle>
      <DialogContent>
        {user && <p>{user.name} さんを削除してよろしいですか？</p>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>キャンセル</Button>
        <Button onClick={onDelete} variant="contained" color="error">
          削除
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserDeleteDialog;
