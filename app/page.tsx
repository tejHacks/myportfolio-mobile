import { Home } from "@/components/home/home";
import { articleList } from "@/lib/articles";

export default function HomePage() {
  return <Home latest={articleList().slice(0, 4)} />;
}
