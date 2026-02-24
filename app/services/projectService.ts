import { prisma } from "../lib/prisma";

export const projectService = {
  // ดึงงานเฉพาะนิสิตในที่ปรึกษาของอาจารย์ท่านนั้น
 getAdvisorProjects: async (teacherId: string) => {
    return await prisma.project.findMany({
      where: {
        student: {
          teacherId: teacherId // ใช้ฟิลด์ที่เราเพิ่งเพิ่มใน Schema
        }
      },
      include: {
        student: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  },

  getAllProjects: async () => {
    return await prisma.project.findMany({
      include: { student: true },
      orderBy: { createdAt: "desc" },
    });
  },

  updateReview: async (projectId: string, status: 'APPROVED' | 'REJECTED', feedback: string) => {
    return await prisma.project.update({
      where: { id: projectId },
      data: { status, feedback },
    });
  },

  createProject: async (studentId: string, title: string, fileUrl: string) => {
    return await prisma.project.create({
      data: {
        studentId,
        title,
        fileUrl,
        status: "PENDING",
      },
    });
  },

  getStudentProjects: async (studentId: string) => {
    return await prisma.project.findMany({
      where: { studentId: studentId },
      orderBy: { createdAt: 'desc' }
    });
  },

  updateProjectFile: async (projectId: string, fileUrl: string) => {
    return await prisma.project.update({
      where: { id: projectId },
      data: {
        fileUrl: fileUrl,
        status: "PENDING",
      },
    });
  },
};