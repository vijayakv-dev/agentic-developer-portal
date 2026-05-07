import type { Repository } from "../types";
import { Card, Box, CardContent, Typography } from "@mui/material";

interface RepositoryOverviewProps {
  repo: Repository;
}

export function RepositoryOverview({ repo }: RepositoryOverviewProps) {
  return (
    <Card
      className="panel repo-overview"
      aria-labelledby="repo-overview-title"
      variant="outlined"
    >
      <CardContent>
        <div className="section-heading">
          <div>
            <Typography variant="subtitle1" className="eyebrow">Step 2</Typography>
            <Typography variant="h6" sx={{ fontWeight: "bold" }} id="repo-overview-title">
              Repository overview
            </Typography>
          </div>
        </div>

        <Card
          sx={{
            m: 1,
            width: "55ch",
          }}
          variant="outlined"
          className="repository-card"
        >
          <CardContent className="repository-card-content" sx={{ padding: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {repo.name}
            </Typography>

            <Typography variant="body2" sx={{ marginBottom: 2 }}>
              {repo.description}
            </Typography>

            <Typography
              className="health-score"
              aria-label={`Repository health score ${repo.healthScore}`}
            >
              <p>
                <strong>Health: </strong>
                <span>{repo.healthScore}</span>
              </p>
            </Typography>

            <Typography
              className="owner"
              aria-label={`Repository owner ${repo.owner}`}
            >
              <strong>Owner:</strong> {repo.owner}
            </Typography>

            <Box
              sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(150px, 100%), 1fr))",
                gap: 2,
                marginTop: 2,
              }}
            >
              {" "}
              
              <article className="insight-card">
                <Typography variant="body2">
                  <strong>Branch: </strong>
                  <span>{repo.branch}</span>
                </Typography>
              </article>
              <article className="insight-card">
                <Typography variant="body2">
                  <strong>Last commit: </strong>
                  <span>{repo.lastCommit}</span>
                </Typography>
              </article>
              <article className="insight-card">
                <Typography variant="body2">
                  <strong>Open PRs: </strong>
                  <span>{repo.openPRs}</span>
                </Typography>
              </article>
            </Box>

            <Box
              sx={{
                marginTop: 2,
                width: "100%",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(150px, 100%), 1fr))",
                gap: 2,
              }}
            >
              {" "}
              <article className="insight-card">
                <Typography variant="body2">
                <strong> Risk: </strong>
                <span>{repo.riskLevel}</span>
                </Typography>
              </article>
              <article className="insight-card">
                <Typography variant="body2">
                <strong>Test coverage: </strong>
                <span>{repo.testCoverage}%</span>
                </Typography>
              </article>
              <article className="insight-card">
                <Typography variant="body2">
                  <strong>Outdated deps: </strong>
                  <span> {repo.dependenciesOutdated}</span>
                </Typography>
              </article>
            </Box>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
