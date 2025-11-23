import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

export interface Notification {
  id: string;
  recipientId: string;
  type: "announcement" | "enrollment" | "completion" | "badge" | "system";
  title: string;
  message: string;
  icon?: string;
  isRead: boolean;
  courseId?: string;
  createdAt: Date;
}

@Injectable({
  providedIn: "root",
})
export class NotificationService {
  private notifications: Notification[] = [];

  // BehaviorSubjects for real-time updates
  private studentNotificationsSubject = new BehaviorSubject<Notification[]>([]);
  private adminNotificationsSubject = new BehaviorSubject<Notification[]>([]);
  private unreadCountSubject = new BehaviorSubject<number>(0);

  constructor() {
    this.updateUnreadCount();
  }

  private updateUnreadCount(): void {
    const unreadCount = this.notifications.filter((n) => !n.isRead).length;
    this.unreadCountSubject.next(unreadCount);
  }

  // Get notifications for a specific user (student)
  getStudentNotifications(userId: string): Observable<Notification[]> {
    return new Observable((observer) => {
      const userNotifications = this.notifications.filter(
        (n) => n.recipientId === userId,
      );
      observer.next(userNotifications);
      observer.complete();
    });
  }

  // Get admin notifications (system-wide)
  getAdminNotifications(): Observable<Notification[]> {
    return this.adminNotificationsSubject.asObservable();
  }

  // Get unread count
  getUnreadCount(): Observable<number> {
    return this.unreadCountSubject.asObservable();
  }

  // Create a notification
  createNotification(
    notification: Omit<Notification, "id" | "createdAt" | "isRead">,
  ): Observable<Notification> {
    return new Observable((observer) => {
      const newNotification: Notification = {
        ...notification,
        id: `notif-${Date.now()}`,
        isRead: false,
        createdAt: new Date(),
      };

      this.notifications.push(newNotification);

      // Update subject for admin notifications if it's a system notification
      if (
        notification.type === "system" ||
        notification.type === "completion"
      ) {
        this.adminNotificationsSubject.next([
          ...this.notifications.filter(
            (n) => n.type === "system" || n.type === "completion",
          ),
        ]);
      }

      this.updateUnreadCount();

      observer.next(newNotification);
      observer.complete();
    });
  }

  // Broadcast completion notification to all admins
  broadcastCompletionNotification(
    studentName: string,
    courseName: string,
    courseId: string,
  ): Observable<Notification> {
    const adminNotification: Omit<Notification, "id" | "createdAt" | "isRead"> =
      {
        recipientId: "admin", // Special ID for broadcast to all admins
        type: "completion",
        title: "Course Completed 🎉",
        message: `${studentName} has completed the course "${courseName}"`,
        icon: "🎓",
        courseId,
      };

    return this.createNotification(adminNotification);
  }

  // Mark notification as read
  markAsRead(notificationId: string): Observable<Notification | undefined> {
    return new Observable((observer) => {
      const notification = this.notifications.find(
        (n) => n.id === notificationId,
      );
      if (notification) {
        notification.isRead = true;
        this.updateUnreadCount();
      }
      observer.next(notification);
      observer.complete();
    });
  }

  // Mark all as read
  markAllAsRead(): Observable<boolean> {
    return new Observable((observer) => {
      this.notifications.forEach((n) => {
        n.isRead = true;
      });
      this.updateUnreadCount();
      observer.next(true);
      observer.complete();
    });
  }

  // Delete a notification
  deleteNotification(notificationId: string): Observable<boolean> {
    return new Observable((observer) => {
      const initialLength = this.notifications.length;
      this.notifications = this.notifications.filter(
        (n) => n.id !== notificationId,
      );
      if (this.notifications.length < initialLength) {
        this.updateUnreadCount();
        observer.next(true);
      } else {
        observer.next(false);
      }
      observer.complete();
    });
  }

  // Get notifications by type
  getNotificationsByType(type: string): Observable<Notification[]> {
    return new Observable((observer) => {
      const filtered = this.notifications.filter((n) => n.type === type);
      observer.next(filtered);
      observer.complete();
    });
  }
}
