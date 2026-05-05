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
            <h2 id="repo-overview-title">Repository overview</h2>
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
            <h3>{repo.name}</h3>

            <p>{repo.description}</p>

            <div
              className="health-score"
              aria-label={`Repository health score ${repo.healthScore}`}
            >
              <p>
                <strong>Health: </strong>
                <span>{repo.healthScore}</span>
              </p>
            </div>

            <p>
              <strong>Owner:</strong> {repo.owner}
            </p>

            <Box
              sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(150px, 100%), 1fr))",
                gap: 2,
              }}
            >
              {" "}
              <article className="insight-card">
                <strong>Branch: </strong>
                <span>{repo.branch}</span>
              </article>
              <article className="insight-card">
                <strong>Last commit: </strong>
                <span>{repo.lastCommit}</span>
              </article>
              <article className="insight-card">
                <strong>Open PRs: </strong>
                <span>{repo.openPRs}</span>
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
                <strong> Risk: </strong>
                <span>{repo.riskLevel}</span>
              </article>
              <article className="insight-card">
                <strong>Test coverage: </strong>
                <span>{repo.testCoverage}%</span>
              </article>
              <article className="insight-card">
                <strong>Outdated deps: </strong>
                <span> {repo.dependenciesOutdated}</span>
              </article>
            </Box>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
