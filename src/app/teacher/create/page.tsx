import AddTeacherForm from "@/components/customui/AddTeacherForm";
import { Card, CardHeader, CardTitle } from "@/components/shadcnui/card";
import { Separator } from "@/components/shadcnui/separator";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Teacher | Student Teacher CRUD App",
  description:
    "A CRUD application built with Next.js, TypeScript, and Tailwind CSS for managing student and teacher data.",
};

const page = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <Card className="w-sm gap-2">
        <CardHeader className="grid place-items-center">
          <CardTitle className="text-2xl">Add Teacher</CardTitle>
        </CardHeader>
        <Separator />
        <AddTeacherForm />
      </Card>
    </section>
  );
};

export default page;
