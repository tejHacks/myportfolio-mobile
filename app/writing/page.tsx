import type { Metadata } from "next";
import { WritingPage } from "@/components/pages/writing";
import { articleList } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles on React Native, mobile security, networking, Rust and how computers work.",
};

export default function Page() {
  return <WritingPage local={articleList()} />;
}
