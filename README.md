# Pixel by Javascript Playground

Access the \[website](https://github.io/ezaca/pixel-by-javascript/) to write a JavaScript function and return the color of each pixel. Very convenient for SDF testing.

Very straightforward.

### Available Functions

| Function | Description |
|----------|-------------|
| `clamp(value, min, max)` | Clamp a value between a minimum and maximum range. |
| `clamp01(value)` | Clamp a value between 0 and 1. |
| `max(a, b)` | Return the larger of two numbers. |
| `min(a, b)` | Return the smaller of two numbers. |
| `sign(a)` | Return the sign of a number (`-1`, `0`, or `1`). |
| `rand(min, max)` | Generate a random integer within the specified range. Minimum is inclusive. Maximum is exclusive. |
| `randf(min, max)` | Generate a random floating-point number within the specified range. Minimum and maximum are inclusive. |
| `length(vector)` | Compute the magnitude of a scalar, 2D vector, or 3D vector. |
| `scale(vector, factor)` | Scale a vector by a numeric factor (standard multiplication). |
| `dot(a, b)` | Calculate the dot product of two vectors. |
| `lerp(a, b, t)` | Linearly interpolate between two vectors. |
| `abs(a)` | Return a vector with component-wise absolute values. |
| `sqrt(a)` | Compute the square root of each vector component. |
| `distance(p1, p2)` | Calculate the distance between two points. |
| `add2(a, b)` | Add two vectors component-wise. |
| `subtract2(a, b)` | Subtract one vector from another component-wise. |
| `v2to3(v)` | Convert a 2D vector to a 3D vector with z = 0. |
| `v3to2(v)` | Convert a 3D vector to a 2D vector by discarding z. |
| `rgbToHsv(rgb)` | Convert an RGB color to HSV format. |
| `hsvToRgb(hsv)` | Convert an HSV color to RGB format. |
| `isVector3(array)` | Check whether an array represents a 3D vector. |
| `isNumber(value)` | Check whether a value is a number. |
| `isNaN(value)` | Check whether a value is `undefined` or `NaN`. |
| `sdf(value)` | Generate a color visualization for a signed distance. |

Have fun!