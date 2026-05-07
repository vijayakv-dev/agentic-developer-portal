import { Card, CardActionArea, Box, CardContent, Typography } from "@mui/material";
import type { AgentTask } from "../types";

interface AgentTaskPickerProps {
  tasks: AgentTask[];
  selectedTaskId: string;
  onSelectTask: (taskId: string) => void;
  onRunTask: () => void;
}

export function AgentTaskPicker({
  tasks,
  selectedTaskId,
  onSelectTask,
}: AgentTaskPickerProps) {
  return (
    <Card className="panel task-panel" aria-labelledby="agent-task-title" sx={{marginTop:2}}  variant="outlined">
      <CardContent>
      <div className="section-heading">
          <Typography variant="subtitle1" className="eyebrow">Step 3</Typography>
          <Typography variant="h6" sx={{ fontWeight: "bold" }} id="agent-task-title">
            Run agent task
          </Typography>
      </div>
      <Box
        className="task-grid"
        sx={{
          display: "grid",
          gridAutoRows: "1fr",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 2,
        }}
      >
        {tasks.map((task) => {
          const selected = task.id === selectedTaskId;
          return (
            <Card variant="outlined"
             sx={{
                border:
                  selected
                    ? "2px solid blue"
                    : "1px solid #ccc",
                borderRadius: "8px",
                boxShadow:
                  selected
                    ? "0 0 10px rgba(0, 0, 255, 0.5)"
                    : "0 1px 3px rgba(0, 0, 0, 0.1)",
                transition: "all 0.3s ease",
              }}
            >
              <CardContent>
              <CardActionArea
                key={task.id}
                type="button"
                className={`task-card ${selected ? "selected" : ""}`}
                onClick={() => onSelectTask(task.id)}
                aria-pressed={selected}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: "bold", textTransform: "uppercase" }}>{task.category}</Typography>
                <Typography variant="body2" sx={{ marginBottom: 1 }}>
                  {task.name}
                </Typography>
                <Typography variant="caption">
                  {task.description}
                </Typography>
              </CardActionArea>
              </CardContent>
            </Card>
          );
        })}
      </Box>
      </CardContent>
    </Card>
  );
}
