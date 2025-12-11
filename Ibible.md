# API Bible (Developer Guide)

This document explains the full backend architecture for the API.

## Architecture Flow
Route → Controller → Service → Data → Response

## Folder Roles
routes/       → API endpoints  
controllers/  → Request handlers  
services/     → Business logic  
middleware/   → Validation & error handling  
models/       → Schema placeholder  
data/         → Local JSON-like dataset  
utils/        → Helper utilities  

## Example Flow
GET /api/cards  
→ cardRoutes  
→ cardController  
→ cardService  
→ cards.js  
→ Response