# BFHL Coding Challenge Submission

Full-stack submission with:

- **Backend:** Node.js + Express
- **Frontend:** React + Vite
- **Architecture:** Modular controllers/routes/services/utils and reusable UI components

## Project Structure

```txt
bfhl-challenge/
  backend/
    src/
      controllers/
      routes/
      services/
      utils/
  frontend/
    src/
      components/
      styles/
```

## Setup

From project root:

```bash
npm install
npm run install:all
npm run dev
```

This starts:

- Backend on `http://localhost:5000`
- Frontend on `http://localhost:5173`

## API Details

### Endpoint

`POST /bfhl`

### Request Body

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Processing Rules Covered

- Trims and validates edges against `X->Y` where `X` and `Y` are single uppercase letters.
- Rejects invalid patterns, self-loops, empty strings, wrong separators, and malformed values.
- Tracks duplicates only once in `duplicate_edges`.
- Handles nodes with multiple parents by keeping the first valid parent only.
- Supports multiple independent trees.
- Detects cycles and returns `tree: {}` for cyclic groups.
- Calculates depth for non-cyclic trees.
- Returns summary with:
  - `total_trees`
  - `total_cycles`
  - `largest_tree_root` (depth tie-break: lexicographically smallest root)

### Example Response

```json
{
  "user_id": "john_doe_01012000",
  "email_id": "john.doe@example.com",
  "college_roll_number": "ABCD123",
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "A": {
          "B": {
            "D": {}
          },
          "C": {}
        }
      },
      "has_cycle": false,
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

## Frontend Features

- Textarea input with realistic sample data
- Loading state and API error handling
- Card-based hierarchy rendering
- Cycle cards clearly highlighted
- Invalid and duplicate sections
- Summary metrics panel
- Raw JSON viewer toggle
- Copy response button

## Notes

- Identity fields are placed in backend constants for easy replacement.
- Data structures use `Map` and `Set` for efficient processing (target size up to 50 nodes).
