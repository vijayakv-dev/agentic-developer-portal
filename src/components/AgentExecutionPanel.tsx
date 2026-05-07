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
            <Typography variant="subtitle1">
              Step 4
            </Typography>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold" }}
              id="execution-title"
            >
              Agent execution
            </Typography>
          </div>
        </div>

        <Box sx={{mt:2}}>
            <Typography variant="subtitle1">
              <strong>Repository:</strong> <span>{repo.name}</span>
            </Typography>
            <Typography variant="subtitle1">
              <strong>Task:</strong> <span>{task}</span>
            </Typography>

            <Box sx={{ background: "grey", borderRadius: "8px", p: 1, mt: 1 }}>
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
        </Box>
      </CardContent>
    </Card>
  );
}
