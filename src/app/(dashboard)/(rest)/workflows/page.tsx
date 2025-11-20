import {
  WorkflowList,
  WorkflowsContainer,
  WorkflowsError,
  WorkflowsLoading,
} from "@/app/feature/workflows/components/workflows";
import { workflowsParamsLoader } from "@/app/feature/workflows/server/params-loader";
import { prefetchWorkflows } from "@/app/feature/workflows/server/prefectch";
import { requireAuth } from "@/lib/auth-utils";
import { HydrateClient } from "@/trpc/server";
import type { SearchParams } from "nuqs/server";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

type Props = {
  searchParams: Promise<SearchParams>
}


const Page = async ({ searchParams }:  Props) => {
  await requireAuth();


  const params = await workflowsParamsLoader(searchParams);

  prefetchWorkflows(params);

  return (
    <WorkflowsContainer>
      <HydrateClient>
        <ErrorBoundary fallback={<WorkflowsError />}>
          <Suspense fallback={<WorkflowsLoading />}>
            <WorkflowList />
          </Suspense>
        </ErrorBoundary>
      </HydrateClient>
    </WorkflowsContainer>
  );
};

export default Page;
