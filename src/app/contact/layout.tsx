import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | 바이브코딩",
  description: "바이브코딩 협업 문의. Spark, Launch, Iterate 패키지.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
