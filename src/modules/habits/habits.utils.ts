export function calculateCurrentStreak(sortedIsoDatesDesc: string[], referenceIsoDate: string): number {
  if (sortedIsoDatesDesc.length === 0) {
    return 0;
  }

  const uniqueDates = Array.from(new Set(sortedIsoDatesDesc)).sort((a, b) => b.localeCompare(a));
  const latest = uniqueDates[0];
  if (!latest) {
    return 0;
  }

  const dayDiffFromRef = diffDaysIso(referenceIsoDate, latest);
  if (dayDiffFromRef > 1 || dayDiffFromRef < 0) {
    return 0;
  }

  let streak = 1;
  for (let i = 1; i < uniqueDates.length; i++) {
    const prev = uniqueDates[i - 1];
    const curr = uniqueDates[i];
    if (!prev || !curr) {
      break;
    }
    if (diffDaysIso(prev, curr) === 1) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

function diffDaysIso(laterIso: string, earlierIso: string): number {
  const laterMs = Date.parse(`${laterIso}T00:00:00Z`);
  const earlierMs = Date.parse(`${earlierIso}T00:00:00Z`);
  return Math.round((laterMs - earlierMs) / 86_400_000);
}
