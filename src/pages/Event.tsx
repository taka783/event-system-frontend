import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { getEvents } from '../mock/events';
import type { getEventListResponse } from '../mock/users';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Box,
  Button,
} from '@mui/material';

const EventPage: React.FC = () => {
  // ★★★処理部分
  // useState<>は状態を管理
  // [現在の値(変数名), 更新関数名]
  const [response, setEvents] = useState<getEventListResponse[]>([]);
  const [loading, setLoading] = useState(true);

  // イベント情報一覧取得
  const fetchEvents = async () => {
    setLoading(true);
    // 実際にはここでAPI呼び出し（モック実装）
    const data = await getEvents();
    setEvents(data);
    console.log(response);
    setLoading(false);
  };

  // AngularでいうところのngOnInit()
  useEffect(() => {
    fetchEvents();
    console.log(response);
  }, []);

  // ★★★HTML部分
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
        <h2>イベント一覧</h2>
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          {/* イベント名検索 */}
          <TextField label="イベント名で検索" variant="outlined" size="small" />

          {/* 主催団体名検索 */}
          <TextField label="主催団体名で検索" variant="outlined" size="small" />

          {/* ステータス選択 */}
          <FormControl variant="outlined" size="small" sx={{ minWidth: 150 }}>
            <InputLabel>ステータス</InputLabel>
            <Select label="ステータス">
              <MenuItem value="">全て</MenuItem>
              <MenuItem value="一時保存">一時保存</MenuItem>
              <MenuItem value="提出済み">提出済み</MenuItem>
              <MenuItem value="承認済み">承認済み</MenuItem>
              <MenuItem value="開催中">開催中</MenuItem>
              <MenuItem value="開催終了">開催終了</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {loading ? (
          <p>読み込み中...</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {[
                  'eventId',
                  'eventName',
                  'organizerName',
                  'statusName',
                  'startDate',
                  'endDate',
                ].map((col) => (
                  <th
                    key={col}
                    style={{
                      borderBottom: '1px solid #ccc',
                      padding: 8,
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                  >
                    {col === 'eventId'
                      ? 'ID'
                      : col === 'eventName'
                      ? 'イベント名'
                      : col === 'organizerName'
                      ? '主催団体名'
                      : col === 'statusName'
                      ? 'ステータス'
                      : col === 'startDate'
                      ? '開催日'
                      : '終了日'}
                  </th>
                ))}
                <th style={{ borderBottom: '1px solid #ccc', padding: 8 }}>
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {response.map((r) => (
                <tr>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {r.eventId}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {r.eventName}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {r.organizerName}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {r.statusName}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {r.startDate}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    {r.endDate}
                  </td>
                  <td style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                    <button
                      style={{
                        padding: '4px 8px',
                        backgroundColor: 'green',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 4,
                        cursor: 'pointer',
                      }}
                      disabled={r.status !== 1}
                    >
                      詳細
                    </button>
                  </td>
                </tr>
              ))}
              {response.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 8 }}>
                    イベントがありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
};

export default EventPage;
