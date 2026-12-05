import { Suspense } from "react";
import ExploreClient from "@/components/ExploreClient";

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="container-az py-24 text-center text-text-tertiary">Loading…</div>}>
      <ExploreClient />
    </Suspense>
  );
}
