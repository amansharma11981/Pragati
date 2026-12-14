import * as React from "react";
import { LearningWorkspace } from "@/components/learn/learning-workspace";
import { LoadingState } from "@/components/ui/state-panels";

export default function LearnPage() {
  return (
    <React.Suspense fallback={<LoadingState rows={3} />}>
      <LearningWorkspace />
    </React.Suspense>
  );
}
