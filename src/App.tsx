import { useMemo, useState } from "react";

import { AgentExecutionPanel } from "./components/AgentExecutionPanel";
import { AgentTaskPicker } from "./components/AgentTaskPicker";
import { RepositoryList } from "./components/RepositoryList";
import { RepositoryOverview } from "./components/RepositoryOverview";
import { agentTasks, repositories } from "./data/mockData";

import type { Repository } from "./types";
import { Box, Typography } from "@mui/material";

import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState<"all" | Repository["riskLevel"]>(
    "all",
  );
  const [selectedRepoId, setSelectedRepoId] = useState(repositories[0].id);
  const [selectedTaskId, setSelectedTaskId] = useState(agentTasks[0].id);

  const [isStreaming, setIsStreaming] = useState(false);

  // const { run, startRun, retryRun, isStreaming } = useMockAgentStream();

  const filteredRepositories = useMemo(() => {
    return repositories.filter((repo) => {
      const matchesQuery = `${repo.name}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesRisk = riskFilter === "all" || repo.riskLevel === riskFilter;
      return matchesQuery && matchesRisk;
    });
  }, [query, riskFilter]);

  const selectedRepo =
    repositories.find((repo) => repo.id === selectedRepoId) ?? repositories[0];
  const selectedTask =
    agentTasks.find((task) => task.id === selectedTaskId) ?? agentTasks[0];

  function handleRunTask() {
    // startRunning the task
  }

  function handleRetry() {
    //retry the task
  }

  return (
    <div className="app-shell">
      <Box sx={{display:"flex", justifyItems:"center", width:"100vw", m:1}}>
        <header className="hero">
          <Typography variant="h4" className="hero-title" sx={{fontWeight:'Bold'}}>Agentic Developer Portal</Typography>
            <Typography variant="h6" className="hero-subtitle">
              Repository workflow + agent execution UI
            </Typography>
            <Typography variant="subtitle1">
              An AI-native developer portal slice where engineers select a
              repository, inspect insights, trigger an agent task, and monitor
              simulated real-time execution logs.
            </Typography>
        </header>
      </Box>
      <Box
        className="layout-grid"
        sx={{
          display: "grid",
          gridAutoRows: "1fr",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 2,
          marginTop: 2,
        }}
      >
        <RepositoryList
          repositories={filteredRepositories}
          selectedRepoId={selectedRepoId}
          query={query}
          riskFilter={riskFilter}
          onQueryChange={setQuery}
          onRiskFilterChange={setRiskFilter}
          onSelectRepo={setSelectedRepoId}
        />

        <div className="main-column">
          <RepositoryOverview repo={selectedRepo} />
          <AgentTaskPicker
            tasks={agentTasks}
            selectedTaskId={selectedTaskId}
            onSelectTask={setSelectedTaskId}
            onRunTask={handleRunTask}
          />
        </div>

        <AgentExecutionPanel
          repo={selectedRepo}
          isStreaming={isStreaming}
          canRetry={!isStreaming}
          onRetry={handleRetry}
          task={selectedTask.name}
        />
      </Box>
    </div>
  );
}

export default App;
