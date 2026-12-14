"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { LearningWorkspace } from "@/components/learn/learning-workspace";
import { LoadingState } from "@/components/ui/state-panels";

function PlaylistLearnContent() {
  const params = useParams<{ id: string }>();
  return <LearningWorkspace key={params.id} playlistId={params.id} />;
}

export default function PlaylistLearnPage() {
  return (
    <React.Suspense fallback={<LoadingState rows={3} />}>
      <PlaylistLearnContent />
    </React.Suspense>
  );
}
