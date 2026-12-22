# ClubFlow

ClubFlow is a server-side rendered design asset management web app for student clubs and organizations. It helps club coordinators submit design requests and lets designers upload and track multiple image versions in a clean timeline view.

## Features

- **Design Request Dashboard** (`/dashboard`): View all design requests sorted by newest first, with status badges (`Pending`, `In-Progress`, `Approved`), version counts, creation dates, and a **Brand Kit** sidebar.
- **Create Design Requests** (`/new-request`): Submit new requests with a project title, description, and design requirements.
- **Version Timeline & Details** (`/project/:id`): Review request requirements and browse submitted design iterations in a reverse-chronological timeline.
- **Image Uploads with Notes** (`POST /project/:id/upload`): Upload new image versions via Multer with optional designer notes. Uploading the first version automatically transitions a request from `Pending` to `In-Progress`.
- **Persistent Local Storage**: Stores project data in `data.json` and uploaded files in `public/uploads/`.

## Tech Stack

- **Backend**: Node.js, Express 5
- **Templating**: EJS (Server-Side Rendering)
- **Styling**: Tailwind CSS (CDN) & Inter font
- **File Uploads**: Multer
- **Config**: dotenv
- **Database Schema**: Mongoose (`models/Project.js` — prepared for MongoDB integration; the server currently runs with a persistent JSON store in `data.json`)

## Project Structure

```text
clubflow/
├── models/
│   └── Project.js        # Mongoose schema for projects and versions
├── public/
│   └── uploads/          # Uploaded design image files
├── views/
│   ├── dashboard.ejs     # Active designs dashboard & Brand Kit sidebar
│   ├── details.ejs       # Project details, upload form & version timeline
│   └── new-request.ejs   # New design request form
├── app.js                # Express server & routes
├── data.json             # Persistent local JSON mock database
├── package.json
├── package-lock.json
├── PROJECT_SPEC.md       # Project specification and planned features
└── .gitignore
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/satwik86/Club_flow.git
   cd Club_flow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. *(Optional)* Create a `.env` file in the project root:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```
   > By default, the app runs on port `3000` and uses `data.json` for persistence.

4. Start the server:
   ```bash
   node app.js
   ```

5. Open your browser and visit `http://localhost:3000` (redirects to `/dashboard`).

## Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Redirects to `/dashboard` |
| `GET` | `/project` | Fallback redirect to `/dashboard` |
| `GET` | `/dashboard` | Lists all design requests |
| `GET` | `/new-request` | Renders the new design request form |
| `POST` | `/new-request` | Creates a new design request |
| `GET` | `/project/:id` | Shows request details and version history |
| `POST` | `/project/:id/upload` | Uploads a new image version (`designFile`) with optional `notes` |

## Roadmap

See [PROJECT_SPEC.md](PROJECT_SPEC.md) for the full project specification. Planned additions include:

- Switching persistence from `data.json` to MongoDB using `models/Project.js`
- Role-based authentication (Club Coordinator & Designer)
- Design approval/rejection actions with revision feedback comments
- Request metadata fields such as dimensions and deadlines

## License

ISC
