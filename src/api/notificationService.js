const STORAGE_KEY = 'hms.notifications';

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const write = (notifications) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  } catch {
    // ignore
  }
};

export const getNotifications = (userId) => {
  return read().filter((n) => n.userId === userId);
};

export const getUnreadCount = (userId) => {
  return getNotifications(userId).filter((n) => !n.read).length;
};

export const addNotification = ({ userId, title, message, type = 'info' }) => {
  const notifications = read();
  notifications.push({
    id: Date.now(),
    userId,
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  });
  write(notifications);
};

export const markAsRead = (userId, notificationId) => {
  const notifications = read();
  const n = notifications.find((n) => n.id === notificationId && n.userId === userId);
  if (n) {
    n.read = true;
    write(notifications);
  }
};

export const markAllAsRead = (userId) => {
  const notifications = read();
  notifications.forEach((n) => {
    if (n.userId === userId) n.read = true;
  });
  write(notifications);
};
