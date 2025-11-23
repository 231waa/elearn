import { Injectable } from "@angular/core";
import { Observable, BehaviorSubject } from "rxjs";
import { Certificate, CertificateTemplate, CertificateField } from "../models";

@Injectable({
  providedIn: "root",
})
export class CertificateService {
  private certificates: Certificate[] = [
    {
      id: "cert1",
      userId: "user1",
      courseId: "1",
      templateId: "template1",
      issuedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      certificateUrl: "https://example.com/certificates/cert1.pdf",
      shareableLink: "https://example.com/verify/cert1",
    },
    {
      id: "cert2",
      userId: "user2",
      courseId: "2",
      templateId: "template1",
      issuedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      certificateUrl: "https://example.com/certificates/cert2.pdf",
      shareableLink: "https://example.com/verify/cert2",
    },
    {
      id: "cert3",
      userId: "user3",
      courseId: "3",
      templateId: "template2",
      issuedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      certificateUrl: "https://example.com/certificates/cert3.pdf",
      shareableLink: "https://example.com/verify/cert3",
    },
  ];

  private templates: CertificateTemplate[] = [
    {
      id: "template1",
      name: "Standard Certificate",
      backgroundImage:
        "https://images.unsplash.com/photo-1526628653108-fb7b360b6f10?w=1200&h=800&fit=crop",
      dynamicFields: [
        {
          name: "Student Name",
          x: 300,
          y: 350,
          fontSize: 48,
          fontFamily: "Arial",
          type: "name",
        },
        {
          name: "Course Name",
          x: 300,
          y: 450,
          fontSize: 32,
          fontFamily: "Arial",
          type: "course",
        },
        {
          name: "Issue Date",
          x: 700,
          y: 650,
          fontSize: 16,
          fontFamily: "Arial",
          type: "date",
        },
      ],
    },
    {
      id: "template2",
      name: "Premium Certificate",
      backgroundImage:
        "https://images.unsplash.com/photo-1599633635335-e1d6fe68d8c0?w=1200&h=800&fit=crop",
      dynamicFields: [
        {
          name: "Student Name",
          x: 350,
          y: 380,
          fontSize: 56,
          fontFamily: "Georgia",
          type: "name",
        },
        {
          name: "Course Name",
          x: 350,
          y: 480,
          fontSize: 36,
          fontFamily: "Georgia",
          type: "course",
        },
        {
          name: "Score",
          x: 350,
          y: 580,
          fontSize: 24,
          fontFamily: "Arial",
          type: "score",
        },
      ],
    },
  ];

  // BehaviorSubjects for real-time updates
  private certificatesSubject = new BehaviorSubject<Certificate[]>(
    this.certificates,
  );
  private templatesSubject = new BehaviorSubject<CertificateTemplate[]>(
    this.templates,
  );
  private statsSubject = new BehaviorSubject<{
    totalCertificates: number;
    totalTemplates: number;
    certificatesIssuedThisMonth: number;
    averageCertificatesPerCourse: number;
  }>({
    totalCertificates: 0,
    totalTemplates: 0,
    certificatesIssuedThisMonth: 0,
    averageCertificatesPerCourse: 0,
  });

  constructor() {
    this.updateStatsSubject();
  }

  private updateStatsSubject(): void {
    const totalCertificates = this.certificates.length;
    const totalTemplates = this.templates.length;
    const thisMonth = new Date();
    thisMonth.setMonth(thisMonth.getMonth() - 1);
    const certificatesIssuedThisMonth = this.certificates.filter(
      (cert) => cert.issuedAt > thisMonth,
    ).length;
    const uniqueCourses = new Set(this.certificates.map((c) => c.courseId))
      .size;
    const averageCertificatesPerCourse =
      uniqueCourses > 0 ? totalCertificates / uniqueCourses : 0;

    this.statsSubject.next({
      totalCertificates,
      totalTemplates,
      certificatesIssuedThisMonth,
      averageCertificatesPerCourse,
    });
  }

  getCertificates(): Observable<Certificate[]> {
    return this.certificatesSubject.asObservable();
  }

  getCertificateById(id: string): Observable<Certificate | undefined> {
    return of(this.certificates.find((cert) => cert.id === id));
  }

  getCertificatesByUser(userId: string): Observable<Certificate[]> {
    return of(this.certificates.filter((cert) => cert.userId === userId));
  }

  getCertificatesByUserId(userId: string): Observable<Certificate[]> {
    return of(this.certificates.filter((cert) => cert.userId === userId));
  }

  getCertificatesByCourse(courseId: string): Observable<Certificate[]> {
    return of(this.certificates.filter((cert) => cert.courseId === courseId));
  }

  addCertificate(
    certificate: Omit<Certificate, "id" | "issuedAt">,
  ): Observable<Certificate> {
    const newCertificate: Certificate = {
      ...certificate,
      id: Date.now().toString(),
      issuedAt: new Date(),
    };
    this.certificates.push(newCertificate);
    return of(newCertificate);
  }

  updateCertificate(
    id: string,
    updates: Partial<Certificate>,
  ): Observable<Certificate | undefined> {
    const certIndex = this.certificates.findIndex((cert) => cert.id === id);
    if (certIndex > -1) {
      this.certificates[certIndex] = {
        ...this.certificates[certIndex],
        ...updates,
      };
      return of(this.certificates[certIndex]);
    }
    return of(undefined);
  }

  deleteCertificate(id: string): Observable<boolean> {
    const initialLength = this.certificates.length;
    this.certificates = this.certificates.filter((cert) => cert.id !== id);
    return of(this.certificates.length < initialLength);
  }

  getTemplates(): Observable<CertificateTemplate[]> {
    return of(this.templates);
  }

  getTemplateById(id: string): Observable<CertificateTemplate | undefined> {
    return of(this.templates.find((template) => template.id === id));
  }

  addTemplate(
    template: Omit<CertificateTemplate, "id">,
  ): Observable<CertificateTemplate> {
    const newTemplate: CertificateTemplate = {
      ...template,
      id: Date.now().toString(),
    };
    this.templates.push(newTemplate);
    return of(newTemplate);
  }

  updateTemplate(
    id: string,
    updates: Partial<CertificateTemplate>,
  ): Observable<CertificateTemplate | undefined> {
    const templateIndex = this.templates.findIndex((t) => t.id === id);
    if (templateIndex > -1) {
      this.templates[templateIndex] = {
        ...this.templates[templateIndex],
        ...updates,
      };
      return of(this.templates[templateIndex]);
    }
    return of(undefined);
  }

  deleteTemplate(id: string): Observable<boolean> {
    const initialLength = this.templates.length;
    this.templates = this.templates.filter((t) => t.id !== id);
    return of(this.templates.length < initialLength);
  }

  getStats(): Observable<{
    totalCertificates: number;
    totalTemplates: number;
    certificatesIssuedThisMonth: number;
    averageCertificatesPerCourse: number;
  }> {
    const totalCertificates = this.certificates.length;
    const totalTemplates = this.templates.length;
    const thisMonth = new Date();
    thisMonth.setMonth(thisMonth.getMonth() - 1);
    const certificatesIssuedThisMonth = this.certificates.filter(
      (cert) => cert.issuedAt > thisMonth,
    ).length;
    const uniqueCourses = new Set(this.certificates.map((c) => c.courseId))
      .size;
    const averageCertificatesPerCourse =
      uniqueCourses > 0 ? totalCertificates / uniqueCourses : 0;

    return of({
      totalCertificates,
      totalTemplates,
      certificatesIssuedThisMonth,
      averageCertificatesPerCourse,
    });
  }
}
