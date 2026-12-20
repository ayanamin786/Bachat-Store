"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import EmptyState from "@/components/EmptyState";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <EmptyState
      icon={AlertTriangle}
      title="Something went wrong"
      message="An unexpected error occurred. You can try again, or head back to the homepage."
      actionLabel="Try again"
      onAction={reset}
    />
  );
}
