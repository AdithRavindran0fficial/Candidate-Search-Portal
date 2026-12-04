# Candidate Search Portal

## Project Overview

Candidate Search Portal is a full-stack application for account registration, candidate profile management, and searching candidate profiles. The ASP.NET Core Web API handles authentication, profile operations, filtering, sorting, and paging. The React frontend provides login, registration, and a candidate directory with search filters.

The backend targets **.NET 10** and uses Entity Framework Core with PostgreSQL, JWT bearer authentication, and BCrypt password hashing. The frontend uses React, TypeScript, Vite, Tailwind CSS, Axios, and React Router.

| Area | Configured technology/version |
|---|---|
| Backend target | .NET `net10.0`; C# (SDK-style project; no language version pinned) |
| Data access | EF Core `10.0.0`; Npgsql EF provider `10.0.0` |
| Database container | PostgreSQL `17` |
| Password hashing | BCrypt.Net-Next `4.2.0` |
| Frontend | React/React DOM `^19.3.1`; TypeScript `~6.0.3`; Vite `^8.4.0`; Tailwind CSS `^4.3.5`; Axios `^1.22.0`; React Router DOM `^7.18.7` |
| Node.js | No exact Node.js version is pinned in the repository. Use a Node.js version supported by the installed Vite 8 release. |

## Features

Implemented features:

- Registration with email and password; passwords are stored as BCrypt hashes.
- Login returns a JWT access token. A successful login updates `LastLogin` when the account already has a candidate profile.
- Authenticated candidate profile creation and retrieval API endpoints.
- Candidate search by name, with optional age, gender, location, education, profile creation date, and last login filters.
- Multiple education values can be sent as a comma-separated query parameter.
- API-side sorting and database-side counting and pagination.
- Frontend login and registration pages, and a candidate search page with sidebar filters, a debounced keyword search, URL query-string filter state, results, and previous/next paging.
- Frontend loading, error, and empty result states. An absent login token redirects from the candidate page; API 401 responses clear session storage and return the browser to `/`.

The frontend does not currently provide a candidate profile creation/edit form. Create and retrieve profile are API capabilities. The candidate results UI does not expose the API sorting options.

## Project Structure

```text
Candidate search/
├── Candidate-Search-Portal/
│   ├── Candidate-Search-Portal.slnx
│   └── Candidate-Search-Portal/
│       ├── Candidate-Search-Portal.csproj
│       ├── Program.cs
│       ├── appsettings.json
│       ├── appsettings.Development.json   # ignored by Git
│       ├── Controllers/
│       ├── Context/
│       ├── DTO/
│       ├── Models/
│       ├── Migrations/
│       ├── Repository/
│       ├── Services/
│       ├── Common/
│       ├── Properties/launchSettings.json
│       ├── Dockerfile
│       └── docker-compose.yml
├── Front-End/
│   ├── package.json                      # workspace-level dependencies
│   └── candidate-frontEnd/
│       ├── package.json                   # Vite app scripts and dependencies
│       ├── vite.config.ts
│       ├── src/
│       │   ├── App.tsx
│       │   ├── Pages/                     # login, register, candidates
│       │   ├── services/                  # Axios, auth, candidate API
│       │   └── types/
│       └── public/
├── .gitignore
└── README.md
```

## Prerequisites

- **.NET SDK 10.0** (backend target framework is `net10.0`).
- **Node.js and npm** compatible with Vite 8. The installed project dependencies specify Vite `^8.4.0`; use a current Node.js release supported by Vite 8.
- **PostgreSQL 17**, or Docker with Docker Compose (the Compose file uses `postgres:17`).
- **Git**.

## Database Setup

### Using PostgreSQL locally

The current local connection settings expect a database named `candidate_db`, user `candidate_user`, and PostgreSQL on port `5433`. Configure these values for your own environment; do not reuse development credentials in a shared or production deployment.

The application reads the connection string from `ConnectionStrings:defaultConnection` (note the lowercase `d` in `defaultConnection`). A local connection string has this shape:

```text
Host=localhost;Port=5433;Database=candidate_db;Username=YOUR_DB_USER;Password=YOUR_DB_PASSWORD
```

Set it with .NET User Secrets from the backend project directory:

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:defaultConnection" "Host=localhost;Port=5433;Database=candidate_db;Username=YOUR_DB_USER;Password=YOUR_DB_PASSWORD"
dotnet user-secrets set "Jwt:Key" "YOUR_SECURE_SIGNING_KEY_AT_LEAST_32_CHARACTERS"
dotnet user-secrets set "Jwt:Issuer" "YOUR_ISSUER"
dotnet user-secrets set "Jwt:Audience" "YOUR_AUDIENCE"
dotnet user-secrets set "Jwt:ExpiryMinutes" "60"
```

The project uses the EF Core 10 tooling. Install the matching CLI if needed, then apply the migrations from `Candidate-Search-Portal/Candidate-Search-Portal`:

```bash
dotnet tool install --global dotnet-ef --version 10.0.0
dotnet ef database update
```

To check which migrations EF Core sees and which have been applied:

```bash
dotnet ef migrations list
```

The repository contains migrations `InitialCreate` and `AddLocationToCandidate`.

### Using Docker PostgreSQL

The Compose configuration publishes PostgreSQL on host port `5433` and persists data in the named volume `postgres_data`. When the API runs in Compose, it connects to host `postgres` on the Compose network and port `5432`.

## Configuration and Secrets

The backend configuration keys used by `Program.cs` and the JWT token generator are:

| Setting | Purpose |
|---|---|
| `ConnectionStrings:defaultConnection` | PostgreSQL connection string |
| `Jwt:Key` | JWT signing key |
| `Jwt:Issuer` | JWT issuer validation and token claim |
| `Jwt:Audience` | JWT audience validation and token claim |
| `Jwt:ExpiryMinutes` | JWT lifetime in minutes |

ASP.NET Core environment variables use double underscores, for example `ConnectionStrings__defaultConnection`, `Jwt__Key`, `Jwt__Issuer`, `Jwt__Audience`, and `Jwt__ExpiryMinutes`. In Compose, the API service overrides the connection string so it addresses the database service as `postgres`.

The frontend Axios base URL is currently hard-coded in `Front-End/candidate-frontEnd/src/services/api.ts` as `https://localhost:7188/api`. It is not currently read from a Vite environment variable. Do not put signing keys or database passwords in frontend configuration; frontend values are public to browser users.

The tracked settings and Compose file contain development configuration values. Treat them as local-only, replace them with private values for your environment, and never publish production credentials or signing keys. `.gitignore` excludes `appsettings.Development.json` and environment files, but `appsettings.json` is tracked; use User Secrets or environment variables for local secrets.

## Backend Setup and Execution

From the repository root:

```bash
cd Candidate-Search-Portal/Candidate-Search-Portal
dotnet restore
dotnet ef database update
dotnet build
dotnet run
```

The launch profiles define `http://localhost:5105` and `https://localhost:7188`. In Development, Swagger UI is enabled at `/swagger`, so the HTTPS launch profile serves it at `https://localhost:7188/swagger` (subject to the local ASP.NET development certificate). The API is hosted under the `/api` route prefix.

## Frontend Setup and Execution

The Vite application is in `Front-End/candidate-frontEnd`:

```bash
cd Front-End/candidate-frontEnd
npm install
npm run dev
npm run build
```

The available scripts are `dev`, `build`, `lint`, and `preview`. Vite's default development URL is `http://localhost:5173`, which is the origin allowed by the backend CORS policy. The API URL is currently set in `src/services/api.ts`; update it there if your backend uses a different URL.

## Docker Setup

`Candidate-Search-Portal/Candidate-Search-Portal/docker-compose.yml` defines two services:

- `postgres`: PostgreSQL 17, published as host port `5433`, with persistent named volume `postgres_data` and a readiness health check.
- `api`: built from the sibling Dockerfile using the .NET 10 SDK and ASP.NET runtime images, published as host port `7188` to container port `8080`, and configured to wait for PostgreSQL health.

From the Compose directory:

```bash
cd Candidate-Search-Portal/Candidate-Search-Portal
docker compose up --build
docker compose ps
docker compose down
```

`docker compose down` retains the named database volume. To remove the persisted database data as well, use `docker compose down --volumes`.

Compose currently supplies development connection and JWT values directly in the YAML. Replace them with private environment-based values before using this setup beyond local development. The API container listens on HTTP port `8080`; the frontend currently calls `https://localhost:7188/api`, while Compose publishes the API as HTTP on `7188`. Configure the frontend URL for HTTP locally or add HTTPS termination before expecting the browser frontend to call the containerized API successfully. The API does not automatically apply EF migrations at startup; run `dotnet ef database update` against the database before using the API.

## API Documentation

All endpoints are served under `/api`. Request/response bodies use the common response envelope where applicable: `Success`, `Message`, `Data`, and `Errors`. JSON casing may follow ASP.NET's configured serializer defaults.

| Method and route | Auth | Purpose and inputs |
|---|---|---|
| `POST /api/Register` | No | Registers with JSON `{ "email": "person@example.com", "password": "YOUR_PASSWORD" }`. Email and password are required; password minimum is 8 characters. Returns HTTP 201 on success. Duplicate email is a conflict. |
| `POST /api/Login` | No | Logs in with the same email/password shape. Returns user ID, email, JWT token, and token expiration. |
| `POST /api/candidates/profile` | Bearer JWT | Creates the signed-in user's profile. Required JSON fields: `name`, `address`, `location`, `dob`, `gender`, `education`. A profile is limited to one per user. |
| `GET /api/candidates/profile` | Bearer JWT | Retrieves the signed-in user's candidate profile. Returns not found if no profile exists. |
| `GET /api/Candidate/search` | Bearer JWT | Searches and pages profiles. Query parameters are listed below. |

Registration example:

```http
POST /api/Register
Content-Type: application/json

{
  "email": "person@example.com",
  "password": "YOUR_PASSWORD"
}
```

Candidate profile example:

```http
POST /api/candidates/profile
Authorization: Bearer YOUR_JWT
Content-Type: application/json

{
  "name": "Example Candidate",
  "address": "Example address",
  "location": "Example City",
  "dob": "1995-04-12T00:00:00Z",
  "gender": "Female",
  "education": "B.Tech"
}
```

### Candidate search query parameters

| Parameter | Default | Behavior |
|---|---:|---|
| `search` | empty | Case-insensitive partial match against candidate name. |
| `currentPage` | `1` | 1-based page number; values below 1 are rejected. |
| `perPage` | `10` | Page size from 1 through 100. |
| `gender` | empty | Case-insensitive exact match. |
| `minAge` | `0` | Minimum age; `0` disables this bound. |
| `maxAge` | `0` | Maximum age; `0` disables this bound. |
| `location` | empty | Case-insensitive exact match (not partial). |
| `education` | empty | Comma-separated exact education values; matching is against any supplied value. |
| `createdFrom`, `createdTo` | empty | Inclusive calendar date range for profile creation. |
| `lastLoginFrom`, `lastLoginTo` | empty | Inclusive calendar date range for last login; profiles with null last login do not match a date filter. |
| `sortBy` | `createdAt` | `createdAt`, `lastLoginAt`, or `age`. |
| `sortOrder` | `desc` | `asc` or `desc`. |

The backend counts matching rows and applies ordering, `Skip`, and `Take` through EF Core before materializing the result. The response includes `Candidates`, `CurrentPage`, `PerPage`, and `TotalPage`. The authenticated user's own profile is excluded.

Example:

```http
GET /api/Candidate/search?search=alex&minAge=25&maxAge=32&gender=Female&education=BCA,MCA&currentPage=1&perPage=10&sortBy=createdAt&sortOrder=desc
Authorization: Bearer YOUR_JWT
```

Date query values should include an explicit UTC offset, for example `createdFrom=2026-01-01T00:00:00Z`, to match PostgreSQL `timestamp with time zone` semantics.

## Database Design

- **Users** stores `UserId`, unique `Email`, `PasswordHash`, and `CreatedAt`. Registration hashes the password with BCrypt.
- **Candidates** stores `CandidateId`, `UserId`, name, address, location, date of birth (`DOB`), gender, education, profile `CreatedAt`, and nullable `LastLogin`.
- `Candidate.UserId` is a unique foreign key to `Users.UserId` with cascade delete, forming a one-to-zero-or-one relationship: a user may register without a profile, but at most one candidate profile can belong to that user.
- Age is not stored; the search repository derives age boundaries from `DOB` at query time.
- `LastLogin` is nullable. Successful login updates it only if the user already has a candidate profile; a login before profile creation does not retain a last-login timestamp.
- Profile and user creation timestamps use UTC in their service paths. The `User` model's property initializer itself uses local `DateTime.Now`, but registration overrides it with UTC.

## Assumptions and Design Decisions

- Registration creates a user account only. Candidate profile creation is a separate authenticated operation.
- Each user can have at most one associated candidate profile. Profile fields are required by the create-profile DTO.
- The candidate profile's date of birth is the source of truth for age.
- Education filtering accepts multiple comma-separated values; the repository matches candidates whose education equals one of those values.
- Search, filtering, sorting, counting, and pagination execute in the database query.
- Search excludes the caller's own candidate profile.
- No refresh-token flow is implemented; the current login flow issues a JWT access token.

## Seed Data and Testing

No seed-data setup or automated test project was found in the repository. To exercise search and pagination, register multiple accounts and create a profile for each through `POST /api/candidates/profile`, then log in as one account and search. That account's own profile is excluded from results, so create more profiles than the desired result page size.

## Known Limitations

- The frontend does not include a profile creation/edit screen, despite the backend profile endpoints.
- Sorting is supported by the API but has no control in the candidate search UI.
- The frontend API base URL is hard-coded, and currently uses HTTPS while the Docker Compose API port is HTTP.
- Compose embeds development database and JWT values directly in YAML and should not be used as-is for production secrets.
- Compose does not run EF migrations automatically.
- Last login is tracked only for users who have a candidate profile at the time of successful login.
- CORS currently allows only `http://localhost:5173`.

## Time Spent

Actual development time: 9 hours 

## Future Improvements

- Add unit and integration tests for authentication, profile management, filters, sorting, and pagination.
- Add refresh tokens and token revocation.
- Add database indexes for commonly filtered and sorted candidate fields after measuring query workloads.
- Add structured logging, tracing, and health/monitoring endpoints.
- Improve frontend validation, profile management, and search accessibility.
- Add CI/CD, production deployment, HTTPS termination, and production-grade secret management.

