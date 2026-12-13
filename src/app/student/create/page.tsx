import AddStudentForm from "@/components/customui/AddStudentForm";
import { Card, CardHeader, CardTitle } from "@/components/shadcnui/card";
import { Separator } from "@/components/shadcnui/separator";
import prisma from "@/lib/dbClient/prisma";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Student | Student Teacher CRUD App",
  description:
    "A CRUD application built with Next.js, TypeScript, and Tailwind CSS for managing student and teacher data.",
};

const page = async () => {
  const allTeachers = await prisma.teacherTable.findMany();
  return (
    <section className="grid h-[90dvh] place-items-center">
      <Card className="w-sm gap-2">
        <CardHeader className="grid place-items-center">
          <CardTitle className="text-2xl">Add Student</CardTitle>
        </CardHeader>
        <Separator />
        <AddStudentForm teacherInfo={allTeachers} />
      </Card>
    </section>
  );
};

export default page;
