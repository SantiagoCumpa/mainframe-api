# Mainframe API

---

## Description

**Mainframe API** is a REST API developed in Node.js and TypeScript that allows downloading datasets and members from a Mainframe server via FTP, using PowerShell scripts for file transfer and management.

The API exposes endpoints to obtain complete datasets or specific members from a library, making it easy to integrate modern systems with Mainframe environments.

---

## Project Structure

```
mainframe-api/
├── src/
│   ├── app.ts
│   ├── controllers/
│   ├── interfaces/
│   ├── middleware/
│   ├── routers/
│   ├── scripts/
│   ├── services/
│   ├── types/
│   └── utils/
├── test/
├── package.json
├── tsconfig.json
├── README.md
├── index.ts
└── pnpm-lock.yaml
```

---

## Installation

1. **Clone the repository:**

```powershell
git clone https://github.com/your-username/mainframe-api.git
cd mainframe-api
```

2. **Install dependencies:**

```powershell
npm install
```

3. **Configure environment variables:**

- Create a `.env` file based on `.env.example` and fill in the values:
  ```env
  API_HOST=localhost
  API_PORT=3000
  USER=<mainframe_user>
  PASSWORD=<mainframe_password>
  MAINFRAME_HOST=<mainframe_ip>
  ```

---

## Usage

### Run in development mode

```powershell
npm run dev
```

---

## Endpoints

### Get a library member

```
GET /api/mainframe/get-member
```

**Body (JSON):**

```json
{
  "library": "<LIBRARY>",
  "member": "<MEMBER>",
  "outputPath": "<OUTPUT>"
}
```

### Get a dataset

```
GET /api/mainframe/get-dataset
```

**Body (JSON):**

```json
{
  "datasetName": "<DATASET>",
  "outputPath": "<OUTPUT>"
}
```

---

## PowerShell Scripts

- `get.dataset.ps1`: Downloads complete datasets.
- `get.member.ps1`: Downloads specific members from a library.

---

## Error Handling

The project implements an error middleware that manages specific responses according to the exit code of the PowerShell scripts. Errors are returned in JSON format with relevant information for the client.

---

## Technologies

- Node.js
- Express 5.x
- TypeScript
- PowerShell (for Mainframe interaction)
- pnpm (package manager)
