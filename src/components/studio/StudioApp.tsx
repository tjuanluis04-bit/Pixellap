import { useEffect } from "react";
import { Editor } from "@/components/studio/Editor";
import { Home } from "@/components/studio/Home";
import { useStudio } from "@/studio/store";

export function StudioApp() {
  const activeId = useStudio((s) => s.activeId);
  const boot = useStudio((s) => s.boot);

  useEffect(() => {
    boot();
  }, [boot]);

  if (!activeId) return <Home />;
  return <Editor />;
}
