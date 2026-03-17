# Density Calculator API

Calculate density from mass and volume.

## Endpoint

### GET `/calculate`

**Parameters:**
- `mass` (required): Mass value
- `volume` (required): Volume value

**Example Request:**
```
http://localhost:3025/calculate?mass=50&volume=10
```

**Example Response:**
```json
{
  "mass": 50,
  "volume": 10,
  "density": 5
}
```
