import { Injectable } from "@angular/core";
import { Observable, BehaviorSubject } from "rxjs";
import { User } from "../models";

@Injectable({
  providedIn: "root",
})
export class UsersService {
  private users: User[] = [
    {
      id: "1",
      email: "admin@lms.com",
      firstName: "Admin",
      lastName: "User",
      role: "admin",
      isActive: true,
      createdAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 30 * 60 * 1000),
      lastLogout: new Date(Date.now() - 25 * 60 * 1000),
    },
    {
      id: "2",
      email: "john.doe@example.com",
      firstName: "John",
      lastName: "Doe",
      role: "student",
      isActive: true,
      createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    {
      id: "3",
      email: "sarah.smith@example.com",
      firstName: "Sarah",
      lastName: "Smith",
      role: "student",
      isActive: true,
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 5 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
      id: "4",
      email: "michael.johnson@example.com",
      firstName: "Michael",
      lastName: "Johnson",
      role: "instructor",
      isActive: true,
      createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 12 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 11 * 60 * 60 * 1000),
    },
    {
      id: "5",
      email: "emma.wilson@example.com",
      firstName: "Emma",
      lastName: "Wilson",
      role: "student",
      isActive: false,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      id: "6",
      email: "david.brown@example.com",
      firstName: "David",
      lastName: "Brown",
      role: "student",
      isActive: true,
      createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 6 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 5 * 60 * 60 * 1000),
    },
    {
      id: "7",
      email: "lisa.anderson@example.com",
      firstName: "Lisa",
      lastName: "Anderson",
      role: "instructor",
      isActive: true,
      createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 20 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 19 * 60 * 60 * 1000),
    },
    {
      id: "8",
      email: "james.martin@example.com",
      firstName: "James",
      lastName: "Martin",
      role: "student",
      isActive: true,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 8 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 7 * 60 * 60 * 1000),
    },
    {
      id: "9",
      email: "olivia.taylor@example.com",
      firstName: "Olivia",
      lastName: "Taylor",
      role: "student",
      isActive: true,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 3 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "10",
      email: "robert.garcia@example.com",
      firstName: "Robert",
      lastName: "Garcia",
      role: "student",
      isActive: false,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      lastLogin: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      lastLogout: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
  ];

  // BehaviorSubjects for real-time updates
  private usersSubject = new BehaviorSubject<User[]>(this.users);
  private statsSubject = new BehaviorSubject<{
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    studentCount: number;
    instructorCount: number;
    adminCount: number;
  }>({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    studentCount: 0,
    instructorCount: 0,
    adminCount: 0,
  });

  constructor() {
    this.updateStatsSubject();
  }

  private updateStatsSubject(): void {
    const stats = {
      totalUsers: this.users.length,
      activeUsers: this.users.filter((u) => u.isActive).length,
      inactiveUsers: this.users.filter((u) => !u.isActive).length,
      studentCount: this.users.filter((u) => u.role === "student").length,
      instructorCount: this.users.filter((u) => u.role === "instructor").length,
      adminCount: this.users.filter((u) => u.role === "admin").length,
    };
    this.statsSubject.next(stats);
  }

  getUsers(): Observable<User[]> {
    return this.usersSubject.asObservable();
  }

  getUserById(id: string): Observable<User | undefined> {
    return new Observable((observer) => {
      const user = this.users.find((user) => user.id === id);
      observer.next(user);
      observer.complete();
    });
  }

  searchUsers(query: string): Observable<User[]> {
    return new Observable((observer) => {
      const lowercaseQuery = query.toLowerCase();
      const results = this.users.filter(
        (user) =>
          user.firstName.toLowerCase().includes(lowercaseQuery) ||
          user.lastName.toLowerCase().includes(lowercaseQuery) ||
          user.email.toLowerCase().includes(lowercaseQuery),
      );
      observer.next(results);
      observer.complete();
    });
  }

  getUsersByRole(role: string): Observable<User[]> {
    return new Observable((observer) => {
      const results = this.users.filter((user) => user.role === role);
      observer.next(results);
      observer.complete();
    });
  }

  toggleUserStatus(userId: string): Observable<User | null> {
    return new Observable((observer) => {
      const user = this.users.find((u) => u.id === userId);
      if (user) {
        user.isActive = !user.isActive;
        user.updatedAt = new Date();
        this.usersSubject.next([...this.users]);
        this.updateStatsSubject();
      }
      observer.next(user || null);
      observer.complete();
    });
  }

  updateUser(id: string, updates: Partial<User>): Observable<User | null> {
    return new Observable((observer) => {
      const user = this.users.find((u) => u.id === id);
      if (user) {
        Object.assign(user, updates, { updatedAt: new Date() });
        this.usersSubject.next([...this.users]);
        this.updateStatsSubject();
      }
      observer.next(user || null);
      observer.complete();
    });
  }

  deleteUser(id: string): Observable<boolean> {
    return new Observable((observer) => {
      const index = this.users.findIndex((u) => u.id === id);
      if (index > -1) {
        this.users.splice(index, 1);
        this.usersSubject.next([...this.users]);
        this.updateStatsSubject();
        observer.next(true);
      } else {
        observer.next(false);
      }
      observer.complete();
    });
  }

  getStats(): Observable<{
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    studentCount: number;
    instructorCount: number;
    adminCount: number;
  }> {
    return this.statsSubject.asObservable();
  }
}
