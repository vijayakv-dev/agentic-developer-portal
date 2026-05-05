
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import type { Repository } from "../types";
import { Card, CardActionArea, CardContent } from "@mui/material";

interface RepositoryListProps {
  repositories: Repository[];
  selectedRepoId: number;
  query: string;
  riskFilter: "all" | Repository["riskLevel"];
  onQueryChange: (value: string) => void;
  onRiskFilterChange: (value: "all" | Repository["riskLevel"]) => void;
  onSelectRepo: (repoId: number) => void;
}

export function RepositoryList({
  repositories,
  selectedRepoId,
  query,

  onQueryChange,

  onSelectRepo,
}: RepositoryListProps) {
  return (
    <Card
      className="panel repository-list"
      aria-labelledby="repository-list-title"
      variant="outlined"
    >
       
      <CardContent>
        <div className="repository-list-header">
           <Typography variant="subtitle1" className="eyebrow">Step 1</Typography>
          <h2 id="repository-list-title">Choose a Repository</h2>
        </div>

        <div className="search">
          <TextField
            sx={{ m: 3, width: "85%" }}
            id="search-repository"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            label="Search by repository name"
          />
        </div>

        <List
          aria-label="repository list"
          sx={{ maxHeight: "90ch", overflowY: "scroll", p: 1 }}
        >
          {repositories.map((repo) => (
            <ListItem key={repo.id}>
              <Card
                sx={{
                  m: 1,
                  width: "85%",
                  border:
                    repo.id === selectedRepoId
                      ? "2px solid blue"
                      : "1px solid #ccc",
                  borderRadius: "8px",
                  boxShadow:
                    repo.id === selectedRepoId
                      ? "0 0 10px rgba(0, 0, 255, 0.5)"
                      : "0 1px 3px rgba(0, 0, 0, 0.1)",
                  transition: "all 0.3s ease",
                }}
                className="repository-card"
              >
                <CardActionArea
                  sx={{ padding: 3 }}
                  onClick={() => onSelectRepo(repo.id)}
                  className={repo.id === selectedRepoId ? "selected" : ""}
                  aria-label={`Select repository ${repo.name}`}
                >
                  <div className="repository-card-content">
                    <h3>{repo.name}</h3>
                    <p>{repo.id}</p>
                    <p>
                      <strong>Language:</strong> {repo.language}
                    </p>
                    <p>
                      <strong>Owner:</strong> {repo.owner}
                    </p>
                    <p>
                      <strong>Risk:</strong> {repo.riskLevel}
                    </p>
                  </div>
                </CardActionArea>
              </Card>
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
