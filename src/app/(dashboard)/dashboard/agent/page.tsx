import { AgentHero } from "@/features/dashboard/agent/components/agent-hero";
import { AgentPipeline } from "@/features/dashboard/agent/components/agent-pipeline";
import { AgentCommissions } from "@/features/dashboard/agent/components/agent-commissions";
import { AgentManagement } from "@/features/dashboard/agent/components/agent-management";

export default function AgentDashboardPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#fffaf2]">
      <AgentHero />
      <AgentPipeline />
      <AgentCommissions />
      <AgentManagement />
    </div>
  );
}
