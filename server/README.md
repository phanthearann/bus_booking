# Server

The Express API uses the dependencies declared in the repository root.

Run it from the repository root:

```sh
npm run dev
```

Or run it without watch mode:

```sh
npm start
```

The server listens on port `3000` by default. Set `PORT` in the environment to
use a different port. The health endpoint is `GET /api/health`.
