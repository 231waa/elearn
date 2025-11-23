import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

export interface Badge {
  id: string;
  userId: string;
  name: string;
  description: string;
  icon: string;
  badgeType:
    | "course_completion"
    | "perfect_score"
    | "speedster"
    | "achievement"
    | "milestone";
  awardedAt: Date;
  courseId?: string;
  metadata?: {
    score?: number;
    courseName?: string;
    [key: string]: any;
  };
}

@Injectable({
  providedIn: "root",
})
export class BadgeService {
  private badges: Badge[] = [];

  // BehaviorSubjects for real-time updates
  private badgesSubject = new BehaviorSubject<Badge[]>([]);
  private userBadgesSubject = new BehaviorSubject<Badge[]>([]);

  constructor() {}

  private updateUserBadgesSubject(userId: string): void {
    const userBadges = this.badges.filter((b) => b.userId === userId);
    this.userBadgesSubject.next(userBadges);
  }

  // Get all badges
  getAllBadges(): Observable<Badge[]> {
    return this.badgesSubject.asObservable();
  }

  // Get user badges
  getUserBadges(userId: string): Observable<Badge[]> {
    return new Observable((observer) => {
      const userBadges = this.badges.filter((b) => b.userId === userId);
      observer.next(userBadges);
      observer.complete();
    });
  }

  // Award a badge to a user
  awardBadge(badge: Omit<Badge, "id" | "awardedAt">): Observable<Badge> {
    return new Observable((observer) => {
      const newBadge: Badge = {
        ...badge,
        id: `badge-${Date.now()}`,
        awardedAt: new Date(),
      };

      // Check if user already has this badge
      const exists = this.badges.some(
        (b) =>
          b.userId === badge.userId &&
          b.badgeType === badge.badgeType &&
          b.courseId === badge.courseId,
      );

      if (!exists) {
        this.badges.push(newBadge);
        this.badgesSubject.next([...this.badges]);
        this.updateUserBadgesSubject(badge.userId);
      }

      observer.next(newBadge);
      observer.complete();
    });
  }

  // Award course completion badge
  awardCourseCompletionBadge(
    userId: string,
    courseId: string,
    courseName: string,
  ): Observable<Badge> {
    const badge: Omit<Badge, "id" | "awardedAt"> = {
      userId,
      name: "Course Master",
      description: `Completed the course "${courseName}"`,
      icon: "🎓",
      badgeType: "course_completion",
      courseId,
      metadata: {
        courseName,
      },
    };

    return this.awardBadge(badge);
  }

  // Award perfect score badge
  awardPerfectScoreBadge(
    userId: string,
    courseId: string,
    quizName: string,
  ): Observable<Badge> {
    const badge: Omit<Badge, "id" | "awardedAt"> = {
      userId,
      name: "Perfect Score",
      description: `Scored 100% on ${quizName}`,
      icon: "⭐",
      badgeType: "perfect_score",
      courseId,
      metadata: {
        score: 100,
        quizName,
      },
    };

    return this.awardBadge(badge);
  }

  // Award speedster badge (completed quickly)
  awardSpeedsterBadge(
    userId: string,
    courseId: string,
    courseName: string,
    timeTaken: number,
  ): Observable<Badge> {
    const badge: Omit<Badge, "id" | "awardedAt"> = {
      userId,
      name: "Speedster",
      description: `Completed ${courseName} in record time`,
      icon: "⚡",
      badgeType: "speedster",
      courseId,
      metadata: {
        courseName,
        timeTaken,
      },
    };

    return this.awardBadge(badge);
  }

  // Get badges by type
  getBadgesByType(badgeType: string): Observable<Badge[]> {
    return new Observable((observer) => {
      const filtered = this.badges.filter((b) => b.badgeType === badgeType);
      observer.next(filtered);
      observer.complete();
    });
  }

  // Get user badge count
  getUserBadgeCount(userId: string): Observable<number> {
    return new Observable((observer) => {
      const count = this.badges.filter((b) => b.userId === userId).length;
      observer.next(count);
      observer.complete();
    });
  }

  // Check if user has a specific badge
  hasBadge(
    userId: string,
    badgeType: string,
    courseId?: string,
  ): Observable<boolean> {
    return new Observable((observer) => {
      const hasBadge = this.badges.some(
        (b) =>
          b.userId === userId &&
          b.badgeType === badgeType &&
          (!courseId || b.courseId === courseId),
      );
      observer.next(hasBadge);
      observer.complete();
    });
  }
}
