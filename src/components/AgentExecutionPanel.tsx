import type { Repository } from "../types";
import { Card, CardContent, Box, Typography, Button } from "@mui/material";
import { agentTaskLogs } from "../data/mockData";

interface AgentExecutionPanelProps {
  repo: Repository;
  isStreaming: boolean;
  canRetry: boolean;
  onRetry: () => void;
  task: string;
}

export function AgentExecutionPanel({
  repo,
  isStreaming,
  onRetry,
  canRetry,
  task,
}: AgentExecutionPanelProps) {
  return (
    <Card
      className="panel execution-panel"
      aria-labelledby="execution-title"
      variant="outlined"
    >
      <CardContent>
        <div className="section-heading">
          <div>
            <Typography variant="subtitle1" className="eyebrow">Step 4</Typography>
            <h2 id="execution-title">Agent execution</h2>
          </div>
        </div>

        <Box>
          <div className="bg-black text-sm text-white p-4 rounded-xl font-mono">
            <div>
              <h2>
                <strong>Repository:</strong> <span>{repo.name}</span>
              </h2>
              <p>
                <strong>Task:</strong> <span>{task}</span>
              </p>
            </div>

            <Box sx={{ background: "grey", borderRadius: "8px", p: 1 }}>
              {agentTaskLogs[0].steps.map((step) => (
                <div key={step.id}>
                  <div>
                    <Typography variant="caption" sx={{ color: "white" }}>
                      {new Date(step.timestamp).toLocaleTimeString()}
                    </Typography>{" "}
                    &nbsp;
                    <Typography variant="caption" sx={{ color: "white" }}>
                      <span>{step.message}</span>
                    </Typography>
                  </div>
                </div>
              ))}
            </Box>
          </div>
        </Box>
      </CardContent>
    </Card>
  );
}
