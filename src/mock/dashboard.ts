export type EventParticipation = {
  eventType: string; // 例: "セミナー", "ワークショップ", "勉強会"
  count: number;
};

export type MonthlyParticipants = {
  month: string; // 例: "2025-12"
  count: number;
};

// モックAPI
export const getEventParticipation = async (): Promise<
  EventParticipation[]
> => {
  return [
    { eventType: 'セミナー', count: 45 },
    { eventType: 'ワークショップ', count: 30 },
    { eventType: '勉強会', count: 25 },
  ];
};

export const getMonthlyParticipants = async (): Promise<
  MonthlyParticipants[]
> => {
  const months = [
    '2025-12',
    '2025-11',
    '2025-10',
    '2025-09',
    '2025-08',
    '2025-07',
  ];
  return months.map((m) => ({
    month: m,
    count: Math.floor(Math.random() * 50) + 10,
  }));
};
