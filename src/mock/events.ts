enum eventStatus {
  temporarily = 0,
  submitted = 1,
  approved = 2,
  progress = 3,
  completed = 4,
}

const eventStatusName = [
  { id: eventStatus.temporarily, name: '一時保存' },
  { id: eventStatus.submitted, name: '提出済み' },
  { id: eventStatus.approved, name: '承認済み' },
  { id: eventStatus.progress, name: '開催中' },
  { id: eventStatus.completed, name: '開催終了' },
];

// イベント情報
export interface Event {
  eventId: number;
  eventName: string;
  organizerId: number;
  status: eventStatus;
  startDate: Date;
  endDate: Date;
  LastUpdateDate: Date;
}

// 主催団体情報
export interface Organizer {
  organizerId: number;
  organizerName: string;
  address: string;
  contactInformation: string;
  LastUpdateDate: Date;
}

// APIレスポンス（joinした形）
export interface getEventListResponse {
  eventId: number;
  eventName: string;
  organizerName: any;
  status: number;
  statusName: any;
  startDate: String;
  endDate: String;
}

let events: Event[] = [
  {
    eventId: 1,
    eventName: 'AAA祭り',
    organizerId: 1,
    status: 4,
    startDate: new Date('2025-01-01T10:00:00'),
    endDate: new Date('2025-01-05T10:00:00'),
    LastUpdateDate: new Date('2025-01-01T10:00:00'),
  },
  {
    eventId: 2,
    eventName: 'ABC大感謝祭',
    organizerId: 1,
    status: 3,
    startDate: new Date('2025-02-01T10:00:00'),
    endDate: new Date('2025-02-05T10:00:00'),
    LastUpdateDate: new Date('2025-02-01T10:00:00'),
  },
  {
    eventId: 3,
    eventName: 'CCCサーキット',
    organizerId: 2,
    status: 3,
    startDate: new Date('2025-02-02T10:00:00'),
    endDate: new Date('2025-02-06T10:00:00'),
    LastUpdateDate: new Date('2025-02-01T10:00:00'),
  },
  {
    eventId: 4,
    eventName: 'SSSS牛タン祭り',
    organizerId: 3,
    status: 2,
    startDate: new Date('2025-02-10T10:00:00'),
    endDate: new Date('2025-02-16T10:00:00'),
    LastUpdateDate: new Date('2025-02-03T10:00:00'),
  },
  {
    eventId: 5,
    eventName: '5周年記念 AAA祭り',
    organizerId: 1,
    status: 1,
    startDate: new Date('2025-03-01T10:00:00'),
    endDate: new Date('2025-03-05T10:00:00'),
    LastUpdateDate: new Date('2025-03-01T10:00:00'),
  },
];

let organizers: Organizer[] = [
  {
    organizerId: 1,
    organizerName: 'AAA社',
    address: '東京都品川区Aエリア1-1-1',
    contactInformation: '000-0000-0000',
    LastUpdateDate: new Date('2025-01-01T10:00:00'),
  },
  {
    organizerId: 2,
    organizerName: '千葉レース運営委員会',
    address: '千葉C市1-1-1',
    contactInformation: '000-0000-0000',
    LastUpdateDate: new Date('2025-02-01T10:00:00'),
  },
  {
    organizerId: 3,
    organizerName: '仙台牛タン協会',
    address: '宮城県S市1-2-3',
    contactInformation: '000-0000-0000',
    LastUpdateDate: new Date('2025-02-05T10:00:00'),
  },
];

function formatDateYYYYMMDD(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 月は0スタートなので+1
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}/${month}/${day}`;
}

// モックでイベント一覧に必要な情報を取得
export const getEvents = (): Promise<getEventListResponse[]> => {
  return new Promise((resolve) => {
    const response: getEventListResponse[] = [];
    for (const event of events) {
      const organizerName = organizers.find(
        (i) => i.organizerId === event.organizerId
      )?.organizerName;
      response.push({
        eventId: event.eventId,
        eventName: event.eventName,
        organizerName: organizerName,
        status: event.status,
        statusName: eventStatusName.find((i) => i.id === event.status)?.name,
        startDate: formatDateYYYYMMDD(event.startDate),
        endDate: formatDateYYYYMMDD(event.endDate),
      });
    }
    setTimeout(() => resolve([...response]), 300);
  });
};
