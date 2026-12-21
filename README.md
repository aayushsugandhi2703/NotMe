# NotMe

A third-person (TPP) 3D horror survival game for Mac (Unreal Engine 5.9). Players fix machines in a dark mansion, call a chopper and escape, while demons hunt them.

**Start any task with one line:** `Do task 3.4` (IDs are in `docs/BUILD-PLAN.md`).

![Ground floor plan](map/out/plan-ground.png)

## 3D model
Drag to turn it, scroll to zoom. A simple version: the mansion's blocks, towers and roofs in the middle, with the valley and mountains 1.5 km around it.

<!-- 3D-PREVIEW:START (made by node map/build.js; do not edit by hand) -->
```stl
solid notme
facet normal 0 0 1
outer loop
vertex 22 0 8.5
vertex 50 -36 8.5
vertex 50 0 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 0 8.5
vertex 22 -36 8.5
vertex 50 -36 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 0 1.5
vertex 22 -36 8.5
vertex 22 0 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 0 1.5
vertex 22 -36 1.5
vertex 22 -36 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 50 0 1.5
vertex 50 -36 8.5
vertex 50 -36 1.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 50 0 1.5
vertex 50 0 8.5
vertex 50 -36 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 22 0 1.5
vertex 50 0 8.5
vertex 50 0 1.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 22 0 1.5
vertex 22 0 8.5
vertex 50 0 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 -36 1.5
vertex 50 -36 8.5
vertex 22 -36 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 -36 1.5
vertex 50 -36 1.5
vertex 50 -36 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -2 8.5
vertex 22 -16 8.5
vertex 22 -2 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -2 8.5
vertex 2 -16 8.5
vertex 22 -16 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -2 0
vertex 2 -16 8.5
vertex 2 -2 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -2 0
vertex 2 -16 0
vertex 2 -16 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -2 0
vertex 22 -16 8.5
vertex 22 -16 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -2 0
vertex 22 -2 8.5
vertex 22 -16 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -2 0
vertex 22 -2 8.5
vertex 22 -2 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -2 0
vertex 2 -2 8.5
vertex 22 -2 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -16 0
vertex 22 -16 8.5
vertex 2 -16 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -16 0
vertex 22 -16 0
vertex 22 -16 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -16 8.5
vertex 22 -21 8.5
vertex 22 -16 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -16 8.5
vertex 2 -21 8.5
vertex 22 -21 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -16 1.5
vertex 2 -21 8.5
vertex 2 -16 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -16 1.5
vertex 2 -21 1.5
vertex 2 -21 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -16 1.5
vertex 22 -21 8.5
vertex 22 -21 1.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -16 1.5
vertex 22 -16 8.5
vertex 22 -21 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -16 1.5
vertex 22 -16 8.5
vertex 22 -16 1.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -16 1.5
vertex 2 -16 8.5
vertex 22 -16 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -21 1.5
vertex 22 -21 8.5
vertex 2 -21 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -21 1.5
vertex 22 -21 1.5
vertex 22 -21 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -21 8.5
vertex 22 -34 8.5
vertex 22 -21 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -21 8.5
vertex 2 -34 8.5
vertex 22 -34 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -21 1.5
vertex 2 -34 8.5
vertex 2 -21 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -21 1.5
vertex 2 -34 1.5
vertex 2 -34 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -21 1.5
vertex 22 -34 8.5
vertex 22 -34 1.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -21 1.5
vertex 22 -21 8.5
vertex 22 -34 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -21 1.5
vertex 22 -21 8.5
vertex 22 -21 1.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -21 1.5
vertex 2 -21 8.5
vertex 22 -21 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -34 1.5
vertex 22 -34 8.5
vertex 2 -34 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -34 1.5
vertex 22 -34 1.5
vertex 22 -34 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -2 8.5
vertex 70 -16 8.5
vertex 70 -2 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -2 8.5
vertex 50 -16 8.5
vertex 70 -16 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -2 1.5
vertex 50 -16 8.5
vertex 50 -2 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -2 1.5
vertex 50 -16 1.5
vertex 50 -16 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -2 1.5
vertex 70 -16 8.5
vertex 70 -16 1.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -2 1.5
vertex 70 -2 8.5
vertex 70 -16 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -2 1.5
vertex 70 -2 8.5
vertex 70 -2 1.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -2 1.5
vertex 50 -2 8.5
vertex 70 -2 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -16 1.5
vertex 70 -16 8.5
vertex 50 -16 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -16 1.5
vertex 70 -16 1.5
vertex 70 -16 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -16 8.5
vertex 70 -21 8.5
vertex 70 -16 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -16 8.5
vertex 50 -21 8.5
vertex 70 -21 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -16 1.5
vertex 50 -21 8.5
vertex 50 -16 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -16 1.5
vertex 50 -21 1.5
vertex 50 -21 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -16 1.5
vertex 70 -21 8.5
vertex 70 -21 1.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -16 1.5
vertex 70 -16 8.5
vertex 70 -21 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -16 1.5
vertex 70 -16 8.5
vertex 70 -16 1.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -16 1.5
vertex 50 -16 8.5
vertex 70 -16 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -21 1.5
vertex 70 -21 8.5
vertex 50 -21 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -21 1.5
vertex 70 -21 1.5
vertex 70 -21 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -21 8.5
vertex 70 -34 8.5
vertex 70 -21 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -21 8.5
vertex 50 -34 8.5
vertex 70 -34 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -21 1.5
vertex 50 -34 8.5
vertex 50 -21 8.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -21 1.5
vertex 50 -34 1.5
vertex 50 -34 8.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -21 1.5
vertex 70 -34 8.5
vertex 70 -34 1.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -21 1.5
vertex 70 -21 8.5
vertex 70 -34 8.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -21 1.5
vertex 70 -21 8.5
vertex 70 -21 1.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -21 1.5
vertex 50 -21 8.5
vertex 70 -21 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -34 1.5
vertex 70 -34 8.5
vertex 50 -34 8.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -34 1.5
vertex 70 -34 1.5
vertex 70 -34 8.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 31 -36 6.7
vertex 41 -44 6.7
vertex 41 -36 6.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 31 -36 6.7
vertex 31 -44 6.7
vertex 41 -44 6.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 31 -36 0.9
vertex 31 -44 6.7
vertex 31 -36 6.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 31 -36 0.9
vertex 31 -44 0.9
vertex 31 -44 6.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 41 -36 0.9
vertex 41 -44 6.7
vertex 41 -44 0.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 41 -36 0.9
vertex 41 -36 6.7
vertex 41 -44 6.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 31 -36 0.9
vertex 41 -36 6.7
vertex 41 -36 0.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 31 -36 0.9
vertex 31 -36 6.7
vertex 41 -36 6.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 31 -44 0.9
vertex 41 -44 6.7
vertex 31 -44 6.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 31 -44 0.9
vertex 41 -44 0.9
vertex 41 -44 6.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 0 15
vertex 50 -36 15
vertex 50 0 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 0 15
vertex 22 -36 15
vertex 50 -36 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 0 9
vertex 22 -36 15
vertex 22 0 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 0 9
vertex 22 -36 9
vertex 22 -36 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 50 0 9
vertex 50 -36 15
vertex 50 -36 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 50 0 9
vertex 50 0 15
vertex 50 -36 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 22 0 9
vertex 50 0 15
vertex 50 0 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 22 0 9
vertex 22 0 15
vertex 50 0 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 -36 9
vertex 50 -36 15
vertex 22 -36 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 -36 9
vertex 50 -36 9
vertex 50 -36 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 29 -28 15
vertex 43 -36 15
vertex 43 -28 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 29 -28 15
vertex 29 -36 15
vertex 43 -36 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 29 -28 9
vertex 29 -36 15
vertex 29 -28 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 29 -28 9
vertex 29 -36 9
vertex 29 -36 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 -28 9
vertex 43 -36 15
vertex 43 -36 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 -28 9
vertex 43 -28 15
vertex 43 -36 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29 -28 9
vertex 43 -28 15
vertex 43 -28 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29 -28 9
vertex 29 -28 15
vertex 43 -28 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 29 -36 9
vertex 43 -36 15
vertex 29 -36 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 29 -36 9
vertex 43 -36 9
vertex 43 -36 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -2 15
vertex 22 -16 15
vertex 22 -2 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -2 15
vertex 2 -16 15
vertex 22 -16 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -2 9
vertex 2 -16 15
vertex 2 -2 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -2 9
vertex 2 -16 9
vertex 2 -16 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -2 9
vertex 22 -16 15
vertex 22 -16 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -2 9
vertex 22 -2 15
vertex 22 -16 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -2 9
vertex 22 -2 15
vertex 22 -2 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -2 9
vertex 2 -2 15
vertex 22 -2 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -16 9
vertex 22 -16 15
vertex 2 -16 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -16 9
vertex 22 -16 9
vertex 22 -16 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 -4.5 15
vertex 19 -13.5 15
vertex 19 -4.5 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 -4.5 15
vertex 5 -13.5 15
vertex 19 -13.5 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 -4.5 7.1
vertex 5 -13.5 15
vertex 5 -4.5 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 -4.5 7.1
vertex 5 -13.5 7.1
vertex 5 -13.5 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 19 -4.5 7.1
vertex 19 -13.5 15
vertex 19 -13.5 7.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 19 -4.5 7.1
vertex 19 -4.5 15
vertex 19 -13.5 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 -4.5 7.1
vertex 19 -4.5 15
vertex 19 -4.5 7.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 -4.5 7.1
vertex 5 -4.5 15
vertex 19 -4.5 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 -13.5 7.1
vertex 19 -13.5 15
vertex 5 -13.5 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 -13.5 7.1
vertex 19 -13.5 7.1
vertex 19 -13.5 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -16 15
vertex 22 -21 15
vertex 22 -16 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -16 15
vertex 2 -21 15
vertex 22 -21 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -16 9
vertex 2 -21 15
vertex 2 -16 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -16 9
vertex 2 -21 9
vertex 2 -21 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -16 9
vertex 22 -21 15
vertex 22 -21 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -16 9
vertex 22 -16 15
vertex 22 -21 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -16 9
vertex 22 -16 15
vertex 22 -16 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 -16 9
vertex 2 -16 15
vertex 22 -16 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -21 9
vertex 22 -21 15
vertex 2 -21 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -21 9
vertex 22 -21 9
vertex 22 -21 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5.5 -21 15
vertex 22 -34 15
vertex 22 -21 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5.5 -21 15
vertex 5.5 -34 15
vertex 22 -34 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5.5 -21 9
vertex 5.5 -34 15
vertex 5.5 -21 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5.5 -21 9
vertex 5.5 -34 9
vertex 5.5 -34 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -21 9
vertex 22 -34 15
vertex 22 -34 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -21 9
vertex 22 -21 15
vertex 22 -34 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5.5 -21 9
vertex 22 -21 15
vertex 22 -21 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5.5 -21 9
vertex 5.5 -21 15
vertex 22 -21 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5.5 -34 9
vertex 22 -34 15
vertex 5.5 -34 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5.5 -34 9
vertex 22 -34 9
vertex 22 -34 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -2 15
vertex 70 -16 15
vertex 70 -2 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -2 15
vertex 50 -16 15
vertex 70 -16 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -2 9
vertex 50 -16 15
vertex 50 -2 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -2 9
vertex 50 -16 9
vertex 50 -16 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -2 9
vertex 70 -16 15
vertex 70 -16 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -2 9
vertex 70 -2 15
vertex 70 -16 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -2 9
vertex 70 -2 15
vertex 70 -2 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -2 9
vertex 50 -2 15
vertex 70 -2 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -16 9
vertex 70 -16 15
vertex 50 -16 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -16 9
vertex 70 -16 9
vertex 70 -16 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -16 15
vertex 70 -21 15
vertex 70 -16 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -16 15
vertex 50 -21 15
vertex 70 -21 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -16 9
vertex 50 -21 15
vertex 50 -16 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -16 9
vertex 50 -21 9
vertex 50 -21 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -16 9
vertex 70 -21 15
vertex 70 -21 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70 -16 9
vertex 70 -16 15
vertex 70 -21 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -16 9
vertex 70 -16 15
vertex 70 -16 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -16 9
vertex 50 -16 15
vertex 70 -16 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -21 9
vertex 70 -21 15
vertex 50 -21 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -21 9
vertex 70 -21 9
vertex 70 -21 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -21 15
vertex 66.5 -34 15
vertex 66.5 -21 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -21 15
vertex 50 -34 15
vertex 66.5 -34 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -21 9
vertex 50 -34 15
vertex 50 -21 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -21 9
vertex 50 -34 9
vertex 50 -34 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 66.5 -21 9
vertex 66.5 -34 15
vertex 66.5 -34 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 66.5 -21 9
vertex 66.5 -21 15
vertex 66.5 -34 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -21 9
vertex 66.5 -21 15
vertex 66.5 -21 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -21 9
vertex 50 -21 15
vertex 66.5 -21 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -34 9
vertex 66.5 -34 15
vertex 50 -34 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -34 9
vertex 66.5 -34 9
vertex 66.5 -34 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -22 16.1
vertex 22 -34 16.1
vertex 22 -22 16.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -22 16.1
vertex 8 -34 16.1
vertex 22 -34 16.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 -22 15.2
vertex 8 -34 16.1
vertex 8 -22 16.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 -22 15.2
vertex 8 -34 15.2
vertex 8 -34 16.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -22 15.2
vertex 22 -34 16.1
vertex 22 -34 15.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -22 15.2
vertex 22 -22 16.1
vertex 22 -34 16.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 -22 15.2
vertex 22 -22 16.1
vertex 22 -22 15.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 -22 15.2
vertex 8 -22 16.1
vertex 22 -22 16.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -34 15.2
vertex 22 -34 16.1
vertex 8 -34 16.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -34 15.2
vertex 22 -34 15.2
vertex 22 -34 16.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9.6 -23.6 17
vertex 20.4 -32.4 17
vertex 20.4 -23.6 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9.6 -23.6 17
vertex 9.6 -32.4 17
vertex 20.4 -32.4 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9.6 -23.6 16.1
vertex 9.6 -32.4 17
vertex 9.6 -23.6 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9.6 -23.6 16.1
vertex 9.6 -32.4 16.1
vertex 9.6 -32.4 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 20.4 -23.6 16.1
vertex 20.4 -32.4 17
vertex 20.4 -32.4 16.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 20.4 -23.6 16.1
vertex 20.4 -23.6 17
vertex 20.4 -32.4 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.6 -23.6 16.1
vertex 20.4 -23.6 17
vertex 20.4 -23.6 16.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.6 -23.6 16.1
vertex 9.6 -23.6 17
vertex 20.4 -23.6 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9.6 -32.4 16.1
vertex 20.4 -32.4 17
vertex 9.6 -32.4 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9.6 -32.4 16.1
vertex 20.4 -32.4 16.1
vertex 20.4 -32.4 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11.2 -25.2 17.9
vertex 18.8 -30.8 17.9
vertex 18.8 -25.2 17.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11.2 -25.2 17.9
vertex 11.2 -30.8 17.9
vertex 18.8 -30.8 17.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11.2 -25.2 17
vertex 11.2 -30.8 17.9
vertex 11.2 -25.2 17.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11.2 -25.2 17
vertex 11.2 -30.8 17
vertex 11.2 -30.8 17.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 18.8 -25.2 17
vertex 18.8 -30.8 17.9
vertex 18.8 -30.8 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 18.8 -25.2 17
vertex 18.8 -25.2 17.9
vertex 18.8 -30.8 17.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.2 -25.2 17
vertex 18.8 -25.2 17.9
vertex 18.8 -25.2 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.2 -25.2 17
vertex 11.2 -25.2 17.9
vertex 18.8 -25.2 17.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11.2 -30.8 17
vertex 18.8 -30.8 17.9
vertex 11.2 -30.8 17.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11.2 -30.8 17
vertex 18.8 -30.8 17
vertex 18.8 -30.8 17.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 12.8 -26.8 18.8
vertex 17.2 -29.2 18.8
vertex 17.2 -26.8 18.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 12.8 -26.8 18.8
vertex 12.8 -29.2 18.8
vertex 17.2 -29.2 18.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 12.8 -26.8 17.9
vertex 12.8 -29.2 18.8
vertex 12.8 -26.8 18.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 12.8 -26.8 17.9
vertex 12.8 -29.2 17.9
vertex 12.8 -29.2 18.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 17.2 -26.8 17.9
vertex 17.2 -29.2 18.8
vertex 17.2 -29.2 17.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 17.2 -26.8 17.9
vertex 17.2 -26.8 18.8
vertex 17.2 -29.2 18.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12.8 -26.8 17.9
vertex 17.2 -26.8 18.8
vertex 17.2 -26.8 17.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12.8 -26.8 17.9
vertex 12.8 -26.8 18.8
vertex 17.2 -26.8 18.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 12.8 -29.2 17.9
vertex 17.2 -29.2 18.8
vertex 12.8 -29.2 18.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 12.8 -29.2 17.9
vertex 17.2 -29.2 17.9
vertex 17.2 -29.2 18.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -22 16.1
vertex 64 -34 16.1
vertex 64 -22 16.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -22 16.1
vertex 50 -34 16.1
vertex 64 -34 16.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -22 15.2
vertex 50 -34 16.1
vertex 50 -22 16.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 50 -22 15.2
vertex 50 -34 15.2
vertex 50 -34 16.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 64 -22 15.2
vertex 64 -34 16.1
vertex 64 -34 15.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 64 -22 15.2
vertex 64 -22 16.1
vertex 64 -34 16.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -22 15.2
vertex 64 -22 16.1
vertex 64 -22 15.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 50 -22 15.2
vertex 50 -22 16.1
vertex 64 -22 16.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -34 15.2
vertex 64 -34 16.1
vertex 50 -34 16.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 50 -34 15.2
vertex 64 -34 15.2
vertex 64 -34 16.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 51.6 -23.6 17
vertex 62.4 -32.4 17
vertex 62.4 -23.6 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 51.6 -23.6 17
vertex 51.6 -32.4 17
vertex 62.4 -32.4 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 51.6 -23.6 16.1
vertex 51.6 -32.4 17
vertex 51.6 -23.6 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 51.6 -23.6 16.1
vertex 51.6 -32.4 16.1
vertex 51.6 -32.4 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 62.4 -23.6 16.1
vertex 62.4 -32.4 17
vertex 62.4 -32.4 16.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 62.4 -23.6 16.1
vertex 62.4 -23.6 17
vertex 62.4 -32.4 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 51.6 -23.6 16.1
vertex 62.4 -23.6 17
vertex 62.4 -23.6 16.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 51.6 -23.6 16.1
vertex 51.6 -23.6 17
vertex 62.4 -23.6 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 51.6 -32.4 16.1
vertex 62.4 -32.4 17
vertex 51.6 -32.4 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 51.6 -32.4 16.1
vertex 62.4 -32.4 16.1
vertex 62.4 -32.4 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 53.2 -25.2 17.9
vertex 60.8 -30.8 17.9
vertex 60.8 -25.2 17.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 53.2 -25.2 17.9
vertex 53.2 -30.8 17.9
vertex 60.8 -30.8 17.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 53.2 -25.2 17
vertex 53.2 -30.8 17.9
vertex 53.2 -25.2 17.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 53.2 -25.2 17
vertex 53.2 -30.8 17
vertex 53.2 -30.8 17.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 60.8 -25.2 17
vertex 60.8 -30.8 17.9
vertex 60.8 -30.8 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 60.8 -25.2 17
vertex 60.8 -25.2 17.9
vertex 60.8 -30.8 17.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 53.2 -25.2 17
vertex 60.8 -25.2 17.9
vertex 60.8 -25.2 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 53.2 -25.2 17
vertex 53.2 -25.2 17.9
vertex 60.8 -25.2 17.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 53.2 -30.8 17
vertex 60.8 -30.8 17.9
vertex 53.2 -30.8 17.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 53.2 -30.8 17
vertex 60.8 -30.8 17
vertex 60.8 -30.8 17.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54.8 -26.8 18.8
vertex 59.2 -29.2 18.8
vertex 59.2 -26.8 18.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54.8 -26.8 18.8
vertex 54.8 -29.2 18.8
vertex 59.2 -29.2 18.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 54.8 -26.8 17.9
vertex 54.8 -29.2 18.8
vertex 54.8 -26.8 18.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 54.8 -26.8 17.9
vertex 54.8 -29.2 17.9
vertex 54.8 -29.2 18.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 59.2 -26.8 17.9
vertex 59.2 -29.2 18.8
vertex 59.2 -29.2 17.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 59.2 -26.8 17.9
vertex 59.2 -26.8 18.8
vertex 59.2 -29.2 18.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54.8 -26.8 17.9
vertex 59.2 -26.8 18.8
vertex 59.2 -26.8 17.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54.8 -26.8 17.9
vertex 54.8 -26.8 18.8
vertex 59.2 -26.8 18.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 54.8 -29.2 17.9
vertex 59.2 -29.2 18.8
vertex 54.8 -29.2 18.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 54.8 -29.2 17.9
vertex 59.2 -29.2 17.9
vertex 59.2 -29.2 18.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 -31.2 17
vertex 13 -32.8 17
vertex 13 -31.2 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 -31.2 17
vertex 11 -32.8 17
vertex 13 -32.8 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 -31.2 15.2
vertex 11 -32.8 17
vertex 11 -31.2 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 -31.2 15.2
vertex 11 -32.8 15.2
vertex 11 -32.8 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13 -31.2 15.2
vertex 13 -32.8 17
vertex 13 -32.8 15.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13 -31.2 15.2
vertex 13 -31.2 17
vertex 13 -32.8 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 -31.2 15.2
vertex 13 -31.2 17
vertex 13 -31.2 15.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 -31.2 15.2
vertex 11 -31.2 17
vertex 13 -31.2 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 -32.8 15.2
vertex 13 -32.8 17
vertex 11 -32.8 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 -32.8 15.2
vertex 13 -32.8 15.2
vertex 13 -32.8 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11.3 -32.8 16.9
vertex 12.7 -32.9 16.9
vertex 12.7 -32.8 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11.3 -32.8 16.9
vertex 11.3 -32.9 16.9
vertex 12.7 -32.9 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11.3 -32.8 16.7
vertex 11.3 -32.9 16.9
vertex 11.3 -32.8 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11.3 -32.8 16.7
vertex 11.3 -32.9 16.7
vertex 11.3 -32.9 16.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12.7 -32.8 16.7
vertex 12.7 -32.9 16.9
vertex 12.7 -32.9 16.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12.7 -32.8 16.7
vertex 12.7 -32.8 16.9
vertex 12.7 -32.9 16.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -32.8 16.7
vertex 12.7 -32.8 16.9
vertex 12.7 -32.8 16.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -32.8 16.7
vertex 11.3 -32.8 16.9
vertex 12.7 -32.8 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11.3 -32.9 16.7
vertex 12.7 -32.9 16.9
vertex 11.3 -32.9 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11.3 -32.9 16.7
vertex 12.7 -32.9 16.7
vertex 12.7 -32.9 16.9
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 13.2 -32 16.9
vertex 12 -32 18.1
vertex 12.8 -32.8 16.9
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 12.8 -32.8 16.9
vertex 12 -32 18.1
vertex 12 -33.2 16.9
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 12 -33.2 16.9
vertex 12 -32 18.1
vertex 11.2 -32.8 16.9
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 11.2 -32.8 16.9
vertex 12 -32 18.1
vertex 10.8 -32 16.9
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 10.8 -32 16.9
vertex 12 -32 18.1
vertex 11.2 -31.2 16.9
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 11.2 -31.2 16.9
vertex 12 -32 18.1
vertex 12 -30.8 16.9
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 12 -30.8 16.9
vertex 12 -32 18.1
vertex 12.8 -31.2 16.9
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 12.8 -31.2 16.9
vertex 12 -32 18.1
vertex 13.2 -32 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 17 -31.2 17
vertex 19 -32.8 17
vertex 19 -31.2 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 17 -31.2 17
vertex 17 -32.8 17
vertex 19 -32.8 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 17 -31.2 15.2
vertex 17 -32.8 17
vertex 17 -31.2 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 17 -31.2 15.2
vertex 17 -32.8 15.2
vertex 17 -32.8 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 19 -31.2 15.2
vertex 19 -32.8 17
vertex 19 -32.8 15.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 19 -31.2 15.2
vertex 19 -31.2 17
vertex 19 -32.8 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 17 -31.2 15.2
vertex 19 -31.2 17
vertex 19 -31.2 15.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 17 -31.2 15.2
vertex 17 -31.2 17
vertex 19 -31.2 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 17 -32.8 15.2
vertex 19 -32.8 17
vertex 17 -32.8 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 17 -32.8 15.2
vertex 19 -32.8 15.2
vertex 19 -32.8 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 17.3 -32.8 16.9
vertex 18.7 -32.9 16.9
vertex 18.7 -32.8 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 17.3 -32.8 16.9
vertex 17.3 -32.9 16.9
vertex 18.7 -32.9 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 17.3 -32.8 16.7
vertex 17.3 -32.9 16.9
vertex 17.3 -32.8 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 17.3 -32.8 16.7
vertex 17.3 -32.9 16.7
vertex 17.3 -32.9 16.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 18.7 -32.8 16.7
vertex 18.7 -32.9 16.9
vertex 18.7 -32.9 16.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 18.7 -32.8 16.7
vertex 18.7 -32.8 16.9
vertex 18.7 -32.9 16.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 17.3 -32.8 16.7
vertex 18.7 -32.8 16.9
vertex 18.7 -32.8 16.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 17.3 -32.8 16.7
vertex 17.3 -32.8 16.9
vertex 18.7 -32.8 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 17.3 -32.9 16.7
vertex 18.7 -32.9 16.9
vertex 17.3 -32.9 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 17.3 -32.9 16.7
vertex 18.7 -32.9 16.7
vertex 18.7 -32.9 16.9
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 19.2 -32 16.9
vertex 18 -32 18.1
vertex 18.8 -32.8 16.9
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 18.8 -32.8 16.9
vertex 18 -32 18.1
vertex 18 -33.2 16.9
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 18 -33.2 16.9
vertex 18 -32 18.1
vertex 17.2 -32.8 16.9
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 17.2 -32.8 16.9
vertex 18 -32 18.1
vertex 16.8 -32 16.9
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 16.8 -32 16.9
vertex 18 -32 18.1
vertex 17.2 -31.2 16.9
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 17.2 -31.2 16.9
vertex 18 -32 18.1
vertex 18 -30.8 16.9
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 18 -30.8 16.9
vertex 18 -32 18.1
vertex 18.8 -31.2 16.9
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 18.8 -31.2 16.9
vertex 18 -32 18.1
vertex 19.2 -32 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 53 -31.2 17
vertex 55 -32.8 17
vertex 55 -31.2 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 53 -31.2 17
vertex 53 -32.8 17
vertex 55 -32.8 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 53 -31.2 15.2
vertex 53 -32.8 17
vertex 53 -31.2 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 53 -31.2 15.2
vertex 53 -32.8 15.2
vertex 53 -32.8 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 55 -31.2 15.2
vertex 55 -32.8 17
vertex 55 -32.8 15.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 55 -31.2 15.2
vertex 55 -31.2 17
vertex 55 -32.8 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 53 -31.2 15.2
vertex 55 -31.2 17
vertex 55 -31.2 15.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 53 -31.2 15.2
vertex 53 -31.2 17
vertex 55 -31.2 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 53 -32.8 15.2
vertex 55 -32.8 17
vertex 53 -32.8 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 53 -32.8 15.2
vertex 55 -32.8 15.2
vertex 55 -32.8 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 53.3 -32.8 16.9
vertex 54.7 -32.9 16.9
vertex 54.7 -32.8 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 53.3 -32.8 16.9
vertex 53.3 -32.9 16.9
vertex 54.7 -32.9 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 53.3 -32.8 16.7
vertex 53.3 -32.9 16.9
vertex 53.3 -32.8 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 53.3 -32.8 16.7
vertex 53.3 -32.9 16.7
vertex 53.3 -32.9 16.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54.7 -32.8 16.7
vertex 54.7 -32.9 16.9
vertex 54.7 -32.9 16.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54.7 -32.8 16.7
vertex 54.7 -32.8 16.9
vertex 54.7 -32.9 16.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 53.3 -32.8 16.7
vertex 54.7 -32.8 16.9
vertex 54.7 -32.8 16.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 53.3 -32.8 16.7
vertex 53.3 -32.8 16.9
vertex 54.7 -32.8 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 53.3 -32.9 16.7
vertex 54.7 -32.9 16.9
vertex 53.3 -32.9 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 53.3 -32.9 16.7
vertex 54.7 -32.9 16.7
vertex 54.7 -32.9 16.9
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 55.2 -32 16.9
vertex 54 -32 18.1
vertex 54.8 -32.8 16.9
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 54.8 -32.8 16.9
vertex 54 -32 18.1
vertex 54 -33.2 16.9
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 54 -33.2 16.9
vertex 54 -32 18.1
vertex 53.2 -32.8 16.9
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 53.2 -32.8 16.9
vertex 54 -32 18.1
vertex 52.8 -32 16.9
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 52.8 -32 16.9
vertex 54 -32 18.1
vertex 53.2 -31.2 16.9
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 53.2 -31.2 16.9
vertex 54 -32 18.1
vertex 54 -30.8 16.9
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 54 -30.8 16.9
vertex 54 -32 18.1
vertex 54.8 -31.2 16.9
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 54.8 -31.2 16.9
vertex 54 -32 18.1
vertex 55.2 -32 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 59 -31.2 17
vertex 61 -32.8 17
vertex 61 -31.2 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 59 -31.2 17
vertex 59 -32.8 17
vertex 61 -32.8 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 59 -31.2 15.2
vertex 59 -32.8 17
vertex 59 -31.2 17
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 59 -31.2 15.2
vertex 59 -32.8 15.2
vertex 59 -32.8 17
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 61 -31.2 15.2
vertex 61 -32.8 17
vertex 61 -32.8 15.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 61 -31.2 15.2
vertex 61 -31.2 17
vertex 61 -32.8 17
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 59 -31.2 15.2
vertex 61 -31.2 17
vertex 61 -31.2 15.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 59 -31.2 15.2
vertex 59 -31.2 17
vertex 61 -31.2 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 59 -32.8 15.2
vertex 61 -32.8 17
vertex 59 -32.8 17
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 59 -32.8 15.2
vertex 61 -32.8 15.2
vertex 61 -32.8 17
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 59.3 -32.8 16.9
vertex 60.7 -32.9 16.9
vertex 60.7 -32.8 16.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 59.3 -32.8 16.9
vertex 59.3 -32.9 16.9
vertex 60.7 -32.9 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 59.3 -32.8 16.7
vertex 59.3 -32.9 16.9
vertex 59.3 -32.8 16.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 59.3 -32.8 16.7
vertex 59.3 -32.9 16.7
vertex 59.3 -32.9 16.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 60.7 -32.8 16.7
vertex 60.7 -32.9 16.9
vertex 60.7 -32.9 16.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 60.7 -32.8 16.7
vertex 60.7 -32.8 16.9
vertex 60.7 -32.9 16.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 59.3 -32.8 16.7
vertex 60.7 -32.8 16.9
vertex 60.7 -32.8 16.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 59.3 -32.8 16.7
vertex 59.3 -32.8 16.9
vertex 60.7 -32.8 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 59.3 -32.9 16.7
vertex 60.7 -32.9 16.9
vertex 59.3 -32.9 16.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 59.3 -32.9 16.7
vertex 60.7 -32.9 16.7
vertex 60.7 -32.9 16.9
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 61.2 -32 16.9
vertex 60 -32 18.1
vertex 60.8 -32.8 16.9
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 60.8 -32.8 16.9
vertex 60 -32 18.1
vertex 60 -33.2 16.9
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 60 -33.2 16.9
vertex 60 -32 18.1
vertex 59.2 -32.8 16.9
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 59.2 -32.8 16.9
vertex 60 -32 18.1
vertex 58.8 -32 16.9
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 58.8 -32 16.9
vertex 60 -32 18.1
vertex 59.2 -31.2 16.9
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 59.2 -31.2 16.9
vertex 60 -32 18.1
vertex 60 -30.8 16.9
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 60 -30.8 16.9
vertex 60 -32 18.1
vertex 60.8 -31.2 16.9
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 60.8 -31.2 16.9
vertex 60 -32 18.1
vertex 61.2 -32 16.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.4 -1 -0.3
vertex 2.7 -2.7 1.5
vertex 2.7 -2.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.4 -1 -0.3
vertex 3.4 -1 1.5
vertex 2.7 -2.7 1.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -2.7 -0.3
vertex 1 -3.4 1.5
vertex 1 -3.4 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -2.7 -0.3
vertex 2.7 -2.7 1.5
vertex 1 -3.4 1.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.4 -0.3
vertex -0.7 -2.7 1.5
vertex -0.7 -2.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.4 -0.3
vertex 1 -3.4 1.5
vertex -0.7 -2.7 1.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -2.7 -0.3
vertex -1.4 -1 1.5
vertex -1.4 -1 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -2.7 -0.3
vertex -0.7 -2.7 1.5
vertex -1.4 -1 1.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.4 -1 -0.3
vertex -0.7 0.7 1.5
vertex -0.7 0.7 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.4 -1 -0.3
vertex -1.4 -1 1.5
vertex -0.7 0.7 1.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 0.7 -0.3
vertex 1 1.4 1.5
vertex 1 1.4 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 0.7 -0.3
vertex -0.7 0.7 1.5
vertex 1 1.4 1.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.4 -0.3
vertex 2.7 0.7 1.5
vertex 2.7 0.7 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.4 -0.3
vertex 1 1.4 1.5
vertex 2.7 0.7 1.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 0.7 -0.3
vertex 3.4 -1 1.5
vertex 3.4 -1 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 0.7 -0.3
vertex 2.7 0.7 1.5
vertex 3.4 -1 1.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.1 -1 -0.3
vertex 2.5 -2.5 18.5
vertex 2.5 -2.5 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.1 -1 -0.3
vertex 3.1 -1 18.5
vertex 2.5 -2.5 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.5 -2.5 -0.3
vertex 1 -3.1 18.5
vertex 1 -3.1 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.5 -2.5 -0.3
vertex 2.5 -2.5 18.5
vertex 1 -3.1 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.1 -0.3
vertex -0.5 -2.5 18.5
vertex -0.5 -2.5 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.1 -0.3
vertex 1 -3.1 18.5
vertex -0.5 -2.5 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.5 -2.5 -0.3
vertex -1.1 -1 18.5
vertex -1.1 -1 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.5 -2.5 -0.3
vertex -0.5 -2.5 18.5
vertex -1.1 -1 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.1 -1 -0.3
vertex -0.5 0.5 18.5
vertex -0.5 0.5 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.1 -1 -0.3
vertex -1.1 -1 18.5
vertex -0.5 0.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.5 0.5 -0.3
vertex 1 1.1 18.5
vertex 1 1.1 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.5 0.5 -0.3
vertex -0.5 0.5 18.5
vertex 1 1.1 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.1 -0.3
vertex 2.5 0.5 18.5
vertex 2.5 0.5 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.1 -0.3
vertex 1 1.1 18.5
vertex 2.5 0.5 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.5 0.5 -0.3
vertex 3.1 -1 18.5
vertex 3.1 -1 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.5 0.5 -0.3
vertex 2.5 0.5 18.5
vertex 3.1 -1 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -1 1.4
vertex 2.6 -2.6 1.7
vertex 2.6 -2.6 1.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -1 1.4
vertex 3.3 -1 1.7
vertex 2.6 -2.6 1.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -2.6 1.4
vertex 1 -3.3 1.7
vertex 1 -3.3 1.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -2.6 1.4
vertex 2.6 -2.6 1.7
vertex 1 -3.3 1.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.3 1.4
vertex -0.6 -2.6 1.7
vertex -0.6 -2.6 1.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.3 1.4
vertex 1 -3.3 1.7
vertex -0.6 -2.6 1.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -2.6 1.4
vertex -1.3 -1 1.7
vertex -1.3 -1 1.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -2.6 1.4
vertex -0.6 -2.6 1.7
vertex -1.3 -1 1.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -1 1.4
vertex -0.6 0.6 1.7
vertex -0.6 0.6 1.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -1 1.4
vertex -1.3 -1 1.7
vertex -0.6 0.6 1.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 0.6 1.4
vertex 1 1.3 1.7
vertex 1 1.3 1.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 0.6 1.4
vertex -0.6 0.6 1.7
vertex 1 1.3 1.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.3 1.4
vertex 2.6 0.6 1.7
vertex 2.6 0.6 1.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.3 1.4
vertex 1 1.3 1.7
vertex 2.6 0.6 1.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 0.6 1.4
vertex 3.3 -1 1.7
vertex 3.3 -1 1.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 0.6 1.4
vertex 2.6 0.6 1.7
vertex 3.3 -1 1.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -1 8.9
vertex 2.6 -2.6 9.2
vertex 2.6 -2.6 8.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -1 8.9
vertex 3.3 -1 9.2
vertex 2.6 -2.6 9.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -2.6 8.9
vertex 1 -3.3 9.2
vertex 1 -3.3 8.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -2.6 8.9
vertex 2.6 -2.6 9.2
vertex 1 -3.3 9.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.3 8.9
vertex -0.6 -2.6 9.2
vertex -0.6 -2.6 8.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.3 8.9
vertex 1 -3.3 9.2
vertex -0.6 -2.6 9.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -2.6 8.9
vertex -1.3 -1 9.2
vertex -1.3 -1 8.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -2.6 8.9
vertex -0.6 -2.6 9.2
vertex -1.3 -1 9.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -1 8.9
vertex -0.6 0.6 9.2
vertex -0.6 0.6 8.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -1 8.9
vertex -1.3 -1 9.2
vertex -0.6 0.6 9.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 0.6 8.9
vertex 1 1.3 9.2
vertex 1 1.3 8.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 0.6 8.9
vertex -0.6 0.6 9.2
vertex 1 1.3 9.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.3 8.9
vertex 2.6 0.6 9.2
vertex 2.6 0.6 8.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.3 8.9
vertex 1 1.3 9.2
vertex 2.6 0.6 9.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 0.6 8.9
vertex 3.3 -1 9.2
vertex 3.3 -1 8.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 0.6 8.9
vertex 2.6 0.6 9.2
vertex 3.3 -1 9.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -1 15.4
vertex 2.6 -2.6 15.7
vertex 2.6 -2.6 15.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -1 15.4
vertex 3.3 -1 15.7
vertex 2.6 -2.6 15.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -2.6 15.4
vertex 1 -3.3 15.7
vertex 1 -3.3 15.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -2.6 15.4
vertex 2.6 -2.6 15.7
vertex 1 -3.3 15.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.3 15.4
vertex -0.6 -2.6 15.7
vertex -0.6 -2.6 15.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.3 15.4
vertex 1 -3.3 15.7
vertex -0.6 -2.6 15.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -2.6 15.4
vertex -1.3 -1 15.7
vertex -1.3 -1 15.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -2.6 15.4
vertex -0.6 -2.6 15.7
vertex -1.3 -1 15.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -1 15.4
vertex -0.6 0.6 15.7
vertex -0.6 0.6 15.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -1 15.4
vertex -1.3 -1 15.7
vertex -0.6 0.6 15.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 0.6 15.4
vertex 1 1.3 15.7
vertex 1 1.3 15.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 0.6 15.4
vertex -0.6 0.6 15.7
vertex 1 1.3 15.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.3 15.4
vertex 2.6 0.6 15.7
vertex 2.6 0.6 15.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.3 15.4
vertex 1 1.3 15.7
vertex 2.6 0.6 15.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 0.6 15.4
vertex 3.3 -1 15.7
vertex 3.3 -1 15.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 0.6 15.4
vertex 2.6 0.6 15.7
vertex 3.3 -1 15.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.5 -1 18.5
vertex 2.7 -2.7 19
vertex 2.7 -2.7 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.5 -1 18.5
vertex 3.5 -1 19
vertex 2.7 -2.7 19
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -2.7 18.5
vertex 1 -3.4 19
vertex 1 -3.4 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -2.7 18.5
vertex 2.7 -2.7 19
vertex 1 -3.4 19
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.4 18.5
vertex -0.7 -2.7 19
vertex -0.7 -2.7 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -3.4 18.5
vertex 1 -3.4 19
vertex -0.7 -2.7 19
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -2.7 18.5
vertex -1.5 -1 19
vertex -1.5 -1 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -2.7 18.5
vertex -0.7 -2.7 19
vertex -1.5 -1 19
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.5 -1 18.5
vertex -0.7 0.7 19
vertex -0.7 0.7 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.5 -1 18.5
vertex -1.5 -1 19
vertex -0.7 0.7 19
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 0.7 18.5
vertex 1 1.5 19
vertex 1 1.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 0.7 18.5
vertex -0.7 0.7 19
vertex 1 1.5 19
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.5 18.5
vertex 2.7 0.7 19
vertex 2.7 0.7 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 1.5 18.5
vertex 1 1.5 19
vertex 2.7 0.7 19
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 0.7 18.5
vertex 3.5 -1 19
vertex 3.5 -1 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 0.7 18.5
vertex 2.7 0.7 19
vertex 3.5 -1 19
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 3.4 -1 19
vertex 1 -1 25
vertex 2.7 -2.7 19
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 2.7 -2.7 19
vertex 1 -1 25
vertex 1 -3.4 19
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 1 -3.4 19
vertex 1 -1 25
vertex -0.7 -2.7 19
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex -0.7 -2.7 19
vertex 1 -1 25
vertex -1.4 -1 19
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex -1.4 -1 19
vertex 1 -1 25
vertex -0.7 0.7 19
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex -0.7 0.7 19
vertex 1 -1 25
vertex 1 1.4 19
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 1 1.4 19
vertex 1 -1 25
vertex 2.7 0.7 19
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 2.7 0.7 19
vertex 1 -1 25
vertex 3.4 -1 19
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 1.1 -1 25.2
vertex 1 -1 26.4
vertex 1.1 -1.1 25.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 1.1 -1.1 25.2
vertex 1 -1 26.4
vertex 1 -1.1 25.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 1 -1.1 25.2
vertex 1 -1 26.4
vertex 0.9 -1.1 25.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 0.9 -1.1 25.2
vertex 1 -1 26.4
vertex 0.9 -1 25.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 0.9 -1 25.2
vertex 1 -1 26.4
vertex 0.9 -0.9 25.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 0.9 -0.9 25.2
vertex 1 -1 26.4
vertex 1 -0.9 25.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 1 -0.9 25.2
vertex 1 -1 26.4
vertex 1.1 -0.9 25.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 1.1 -0.9 25.2
vertex 1 -1 26.4
vertex 1.1 -1 25.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.4 -1 -0.3
vertex 72.7 -2.7 1.5
vertex 72.7 -2.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.4 -1 -0.3
vertex 73.4 -1 1.5
vertex 72.7 -2.7 1.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -2.7 -0.3
vertex 71 -3.4 1.5
vertex 71 -3.4 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -2.7 -0.3
vertex 72.7 -2.7 1.5
vertex 71 -3.4 1.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.4 -0.3
vertex 69.3 -2.7 1.5
vertex 69.3 -2.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.4 -0.3
vertex 71 -3.4 1.5
vertex 69.3 -2.7 1.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -2.7 -0.3
vertex 68.6 -1 1.5
vertex 68.6 -1 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -2.7 -0.3
vertex 69.3 -2.7 1.5
vertex 68.6 -1 1.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -1 -0.3
vertex 69.3 0.7 1.5
vertex 69.3 0.7 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -1 -0.3
vertex 68.6 -1 1.5
vertex 69.3 0.7 1.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 0.7 -0.3
vertex 71 1.4 1.5
vertex 71 1.4 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 0.7 -0.3
vertex 69.3 0.7 1.5
vertex 71 1.4 1.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.4 -0.3
vertex 72.7 0.7 1.5
vertex 72.7 0.7 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.4 -0.3
vertex 71 1.4 1.5
vertex 72.7 0.7 1.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 0.7 -0.3
vertex 73.4 -1 1.5
vertex 73.4 -1 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 0.7 -0.3
vertex 72.7 0.7 1.5
vertex 73.4 -1 1.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.1 -1 -0.3
vertex 72.5 -2.5 18.5
vertex 72.5 -2.5 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.1 -1 -0.3
vertex 73.1 -1 18.5
vertex 72.5 -2.5 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.5 -2.5 -0.3
vertex 71 -3.1 18.5
vertex 71 -3.1 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.5 -2.5 -0.3
vertex 72.5 -2.5 18.5
vertex 71 -3.1 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.1 -0.3
vertex 69.5 -2.5 18.5
vertex 69.5 -2.5 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.1 -0.3
vertex 71 -3.1 18.5
vertex 69.5 -2.5 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.5 -2.5 -0.3
vertex 68.9 -1 18.5
vertex 68.9 -1 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.5 -2.5 -0.3
vertex 69.5 -2.5 18.5
vertex 68.9 -1 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.9 -1 -0.3
vertex 69.5 0.5 18.5
vertex 69.5 0.5 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.9 -1 -0.3
vertex 68.9 -1 18.5
vertex 69.5 0.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.5 0.5 -0.3
vertex 71 1.1 18.5
vertex 71 1.1 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.5 0.5 -0.3
vertex 69.5 0.5 18.5
vertex 71 1.1 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.1 -0.3
vertex 72.5 0.5 18.5
vertex 72.5 0.5 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.1 -0.3
vertex 71 1.1 18.5
vertex 72.5 0.5 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.5 0.5 -0.3
vertex 73.1 -1 18.5
vertex 73.1 -1 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.5 0.5 -0.3
vertex 72.5 0.5 18.5
vertex 73.1 -1 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -1 1.4
vertex 72.6 -2.6 1.7
vertex 72.6 -2.6 1.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -1 1.4
vertex 73.3 -1 1.7
vertex 72.6 -2.6 1.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -2.6 1.4
vertex 71 -3.3 1.7
vertex 71 -3.3 1.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -2.6 1.4
vertex 72.6 -2.6 1.7
vertex 71 -3.3 1.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.3 1.4
vertex 69.4 -2.6 1.7
vertex 69.4 -2.6 1.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.3 1.4
vertex 71 -3.3 1.7
vertex 69.4 -2.6 1.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -2.6 1.4
vertex 68.7 -1 1.7
vertex 68.7 -1 1.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -2.6 1.4
vertex 69.4 -2.6 1.7
vertex 68.7 -1 1.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -1 1.4
vertex 69.4 0.6 1.7
vertex 69.4 0.6 1.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -1 1.4
vertex 68.7 -1 1.7
vertex 69.4 0.6 1.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 0.6 1.4
vertex 71 1.3 1.7
vertex 71 1.3 1.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 0.6 1.4
vertex 69.4 0.6 1.7
vertex 71 1.3 1.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.3 1.4
vertex 72.6 0.6 1.7
vertex 72.6 0.6 1.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.3 1.4
vertex 71 1.3 1.7
vertex 72.6 0.6 1.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 0.6 1.4
vertex 73.3 -1 1.7
vertex 73.3 -1 1.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 0.6 1.4
vertex 72.6 0.6 1.7
vertex 73.3 -1 1.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -1 8.9
vertex 72.6 -2.6 9.2
vertex 72.6 -2.6 8.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -1 8.9
vertex 73.3 -1 9.2
vertex 72.6 -2.6 9.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -2.6 8.9
vertex 71 -3.3 9.2
vertex 71 -3.3 8.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -2.6 8.9
vertex 72.6 -2.6 9.2
vertex 71 -3.3 9.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.3 8.9
vertex 69.4 -2.6 9.2
vertex 69.4 -2.6 8.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.3 8.9
vertex 71 -3.3 9.2
vertex 69.4 -2.6 9.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -2.6 8.9
vertex 68.7 -1 9.2
vertex 68.7 -1 8.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -2.6 8.9
vertex 69.4 -2.6 9.2
vertex 68.7 -1 9.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -1 8.9
vertex 69.4 0.6 9.2
vertex 69.4 0.6 8.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -1 8.9
vertex 68.7 -1 9.2
vertex 69.4 0.6 9.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 0.6 8.9
vertex 71 1.3 9.2
vertex 71 1.3 8.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 0.6 8.9
vertex 69.4 0.6 9.2
vertex 71 1.3 9.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.3 8.9
vertex 72.6 0.6 9.2
vertex 72.6 0.6 8.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.3 8.9
vertex 71 1.3 9.2
vertex 72.6 0.6 9.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 0.6 8.9
vertex 73.3 -1 9.2
vertex 73.3 -1 8.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 0.6 8.9
vertex 72.6 0.6 9.2
vertex 73.3 -1 9.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -1 15.4
vertex 72.6 -2.6 15.7
vertex 72.6 -2.6 15.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -1 15.4
vertex 73.3 -1 15.7
vertex 72.6 -2.6 15.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -2.6 15.4
vertex 71 -3.3 15.7
vertex 71 -3.3 15.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -2.6 15.4
vertex 72.6 -2.6 15.7
vertex 71 -3.3 15.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.3 15.4
vertex 69.4 -2.6 15.7
vertex 69.4 -2.6 15.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.3 15.4
vertex 71 -3.3 15.7
vertex 69.4 -2.6 15.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -2.6 15.4
vertex 68.7 -1 15.7
vertex 68.7 -1 15.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -2.6 15.4
vertex 69.4 -2.6 15.7
vertex 68.7 -1 15.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -1 15.4
vertex 69.4 0.6 15.7
vertex 69.4 0.6 15.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -1 15.4
vertex 68.7 -1 15.7
vertex 69.4 0.6 15.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 0.6 15.4
vertex 71 1.3 15.7
vertex 71 1.3 15.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 0.6 15.4
vertex 69.4 0.6 15.7
vertex 71 1.3 15.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.3 15.4
vertex 72.6 0.6 15.7
vertex 72.6 0.6 15.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.3 15.4
vertex 71 1.3 15.7
vertex 72.6 0.6 15.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 0.6 15.4
vertex 73.3 -1 15.7
vertex 73.3 -1 15.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 0.6 15.4
vertex 72.6 0.6 15.7
vertex 73.3 -1 15.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.5 -1 18.5
vertex 72.7 -2.7 19
vertex 72.7 -2.7 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.5 -1 18.5
vertex 73.5 -1 19
vertex 72.7 -2.7 19
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -2.7 18.5
vertex 71 -3.4 19
vertex 71 -3.4 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -2.7 18.5
vertex 72.7 -2.7 19
vertex 71 -3.4 19
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.4 18.5
vertex 69.3 -2.7 19
vertex 69.3 -2.7 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -3.4 18.5
vertex 71 -3.4 19
vertex 69.3 -2.7 19
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -2.7 18.5
vertex 68.6 -1 19
vertex 68.6 -1 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -2.7 18.5
vertex 69.3 -2.7 19
vertex 68.6 -1 19
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -1 18.5
vertex 69.3 0.7 19
vertex 69.3 0.7 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -1 18.5
vertex 68.6 -1 19
vertex 69.3 0.7 19
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 0.7 18.5
vertex 71 1.5 19
vertex 71 1.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 0.7 18.5
vertex 69.3 0.7 19
vertex 71 1.5 19
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.5 18.5
vertex 72.7 0.7 19
vertex 72.7 0.7 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 1.5 18.5
vertex 71 1.5 19
vertex 72.7 0.7 19
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 0.7 18.5
vertex 73.5 -1 19
vertex 73.5 -1 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 0.7 18.5
vertex 72.7 0.7 19
vertex 73.5 -1 19
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 73.4 -1 19
vertex 71 -1 25
vertex 72.7 -2.7 19
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 72.7 -2.7 19
vertex 71 -1 25
vertex 71 -3.4 19
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 71 -3.4 19
vertex 71 -1 25
vertex 69.3 -2.7 19
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex 69.3 -2.7 19
vertex 71 -1 25
vertex 68.6 -1 19
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex 68.6 -1 19
vertex 71 -1 25
vertex 69.3 0.7 19
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex 69.3 0.7 19
vertex 71 -1 25
vertex 71 1.4 19
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 71 1.4 19
vertex 71 -1 25
vertex 72.7 0.7 19
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 72.7 0.7 19
vertex 71 -1 25
vertex 73.4 -1 19
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 71.1 -1 25.2
vertex 71 -1 26.4
vertex 71.1 -1.1 25.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 71.1 -1.1 25.2
vertex 71 -1 26.4
vertex 71 -1.1 25.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 71 -1.1 25.2
vertex 71 -1 26.4
vertex 70.9 -1.1 25.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 70.9 -1.1 25.2
vertex 71 -1 26.4
vertex 70.9 -1 25.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 70.9 -1 25.2
vertex 71 -1 26.4
vertex 70.9 -0.9 25.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 70.9 -0.9 25.2
vertex 71 -1 26.4
vertex 71 -0.9 25.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 71 -0.9 25.2
vertex 71 -1 26.4
vertex 71.1 -0.9 25.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 71.1 -0.9 25.2
vertex 71 -1 26.4
vertex 71.1 -1 25.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.4 -35 -0.3
vertex 2.7 -36.7 1.5
vertex 2.7 -36.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.4 -35 -0.3
vertex 3.4 -35 1.5
vertex 2.7 -36.7 1.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -36.7 -0.3
vertex 1 -37.4 1.5
vertex 1 -37.4 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -36.7 -0.3
vertex 2.7 -36.7 1.5
vertex 1 -37.4 1.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.4 -0.3
vertex -0.7 -36.7 1.5
vertex -0.7 -36.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.4 -0.3
vertex 1 -37.4 1.5
vertex -0.7 -36.7 1.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -36.7 -0.3
vertex -1.4 -35 1.5
vertex -1.4 -35 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -36.7 -0.3
vertex -0.7 -36.7 1.5
vertex -1.4 -35 1.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.4 -35 -0.3
vertex -0.7 -33.3 1.5
vertex -0.7 -33.3 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.4 -35 -0.3
vertex -1.4 -35 1.5
vertex -0.7 -33.3 1.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 -33.3 -0.3
vertex 1 -32.6 1.5
vertex 1 -32.6 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 -33.3 -0.3
vertex -0.7 -33.3 1.5
vertex 1 -32.6 1.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.6 -0.3
vertex 2.7 -33.3 1.5
vertex 2.7 -33.3 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.6 -0.3
vertex 1 -32.6 1.5
vertex 2.7 -33.3 1.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 -33.3 -0.3
vertex 3.4 -35 1.5
vertex 3.4 -35 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 -33.3 -0.3
vertex 2.7 -33.3 1.5
vertex 3.4 -35 1.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.1 -35 -0.3
vertex 2.5 -36.5 18.5
vertex 2.5 -36.5 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.1 -35 -0.3
vertex 3.1 -35 18.5
vertex 2.5 -36.5 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.5 -36.5 -0.3
vertex 1 -37.1 18.5
vertex 1 -37.1 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.5 -36.5 -0.3
vertex 2.5 -36.5 18.5
vertex 1 -37.1 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.1 -0.3
vertex -0.5 -36.5 18.5
vertex -0.5 -36.5 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.1 -0.3
vertex 1 -37.1 18.5
vertex -0.5 -36.5 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.5 -36.5 -0.3
vertex -1.1 -35 18.5
vertex -1.1 -35 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.5 -36.5 -0.3
vertex -0.5 -36.5 18.5
vertex -1.1 -35 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.1 -35 -0.3
vertex -0.5 -33.5 18.5
vertex -0.5 -33.5 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.1 -35 -0.3
vertex -1.1 -35 18.5
vertex -0.5 -33.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.5 -33.5 -0.3
vertex 1 -32.9 18.5
vertex 1 -32.9 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.5 -33.5 -0.3
vertex -0.5 -33.5 18.5
vertex 1 -32.9 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.9 -0.3
vertex 2.5 -33.5 18.5
vertex 2.5 -33.5 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.9 -0.3
vertex 1 -32.9 18.5
vertex 2.5 -33.5 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.5 -33.5 -0.3
vertex 3.1 -35 18.5
vertex 3.1 -35 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.5 -33.5 -0.3
vertex 2.5 -33.5 18.5
vertex 3.1 -35 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -35 1.4
vertex 2.6 -36.6 1.7
vertex 2.6 -36.6 1.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -35 1.4
vertex 3.3 -35 1.7
vertex 2.6 -36.6 1.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -36.6 1.4
vertex 1 -37.3 1.7
vertex 1 -37.3 1.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -36.6 1.4
vertex 2.6 -36.6 1.7
vertex 1 -37.3 1.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.3 1.4
vertex -0.6 -36.6 1.7
vertex -0.6 -36.6 1.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.3 1.4
vertex 1 -37.3 1.7
vertex -0.6 -36.6 1.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -36.6 1.4
vertex -1.3 -35 1.7
vertex -1.3 -35 1.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -36.6 1.4
vertex -0.6 -36.6 1.7
vertex -1.3 -35 1.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -35 1.4
vertex -0.6 -33.4 1.7
vertex -0.6 -33.4 1.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -35 1.4
vertex -1.3 -35 1.7
vertex -0.6 -33.4 1.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 -33.4 1.4
vertex 1 -32.7 1.7
vertex 1 -32.7 1.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 -33.4 1.4
vertex -0.6 -33.4 1.7
vertex 1 -32.7 1.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.7 1.4
vertex 2.6 -33.4 1.7
vertex 2.6 -33.4 1.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.7 1.4
vertex 1 -32.7 1.7
vertex 2.6 -33.4 1.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 -33.4 1.4
vertex 3.3 -35 1.7
vertex 3.3 -35 1.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 -33.4 1.4
vertex 2.6 -33.4 1.7
vertex 3.3 -35 1.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -35 8.9
vertex 2.6 -36.6 9.2
vertex 2.6 -36.6 8.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -35 8.9
vertex 3.3 -35 9.2
vertex 2.6 -36.6 9.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -36.6 8.9
vertex 1 -37.3 9.2
vertex 1 -37.3 8.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -36.6 8.9
vertex 2.6 -36.6 9.2
vertex 1 -37.3 9.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.3 8.9
vertex -0.6 -36.6 9.2
vertex -0.6 -36.6 8.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.3 8.9
vertex 1 -37.3 9.2
vertex -0.6 -36.6 9.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -36.6 8.9
vertex -1.3 -35 9.2
vertex -1.3 -35 8.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -36.6 8.9
vertex -0.6 -36.6 9.2
vertex -1.3 -35 9.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -35 8.9
vertex -0.6 -33.4 9.2
vertex -0.6 -33.4 8.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -35 8.9
vertex -1.3 -35 9.2
vertex -0.6 -33.4 9.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 -33.4 8.9
vertex 1 -32.7 9.2
vertex 1 -32.7 8.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 -33.4 8.9
vertex -0.6 -33.4 9.2
vertex 1 -32.7 9.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.7 8.9
vertex 2.6 -33.4 9.2
vertex 2.6 -33.4 8.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.7 8.9
vertex 1 -32.7 9.2
vertex 2.6 -33.4 9.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 -33.4 8.9
vertex 3.3 -35 9.2
vertex 3.3 -35 8.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 -33.4 8.9
vertex 2.6 -33.4 9.2
vertex 3.3 -35 9.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -35 15.4
vertex 2.6 -36.6 15.7
vertex 2.6 -36.6 15.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.3 -35 15.4
vertex 3.3 -35 15.7
vertex 2.6 -36.6 15.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -36.6 15.4
vertex 1 -37.3 15.7
vertex 1 -37.3 15.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.6 -36.6 15.4
vertex 2.6 -36.6 15.7
vertex 1 -37.3 15.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.3 15.4
vertex -0.6 -36.6 15.7
vertex -0.6 -36.6 15.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.3 15.4
vertex 1 -37.3 15.7
vertex -0.6 -36.6 15.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -36.6 15.4
vertex -1.3 -35 15.7
vertex -1.3 -35 15.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.6 -36.6 15.4
vertex -0.6 -36.6 15.7
vertex -1.3 -35 15.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -35 15.4
vertex -0.6 -33.4 15.7
vertex -0.6 -33.4 15.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.3 -35 15.4
vertex -1.3 -35 15.7
vertex -0.6 -33.4 15.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 -33.4 15.4
vertex 1 -32.7 15.7
vertex 1 -32.7 15.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.6 -33.4 15.4
vertex -0.6 -33.4 15.7
vertex 1 -32.7 15.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.7 15.4
vertex 2.6 -33.4 15.7
vertex 2.6 -33.4 15.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.7 15.4
vertex 1 -32.7 15.7
vertex 2.6 -33.4 15.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 -33.4 15.4
vertex 3.3 -35 15.7
vertex 3.3 -35 15.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.6 -33.4 15.4
vertex 2.6 -33.4 15.7
vertex 3.3 -35 15.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.5 -35 18.5
vertex 2.7 -36.7 19
vertex 2.7 -36.7 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 3.5 -35 18.5
vertex 3.5 -35 19
vertex 2.7 -36.7 19
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -36.7 18.5
vertex 1 -37.4 19
vertex 1 -37.4 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.7 -36.7 18.5
vertex 2.7 -36.7 19
vertex 1 -37.4 19
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.4 18.5
vertex -0.7 -36.7 19
vertex -0.7 -36.7 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1 -37.4 18.5
vertex 1 -37.4 19
vertex -0.7 -36.7 19
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -36.7 18.5
vertex -1.5 -35 19
vertex -1.5 -35 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -36.7 18.5
vertex -0.7 -36.7 19
vertex -1.5 -35 19
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.5 -35 18.5
vertex -0.7 -33.3 19
vertex -0.7 -33.3 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -1.5 -35 18.5
vertex -1.5 -35 19
vertex -0.7 -33.3 19
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 -33.3 18.5
vertex 1 -32.5 19
vertex 1 -32.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 -33.3 18.5
vertex -0.7 -33.3 19
vertex 1 -32.5 19
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.5 18.5
vertex 2.7 -33.3 19
vertex 2.7 -33.3 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1 -32.5 18.5
vertex 1 -32.5 19
vertex 2.7 -33.3 19
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 -33.3 18.5
vertex 3.5 -35 19
vertex 3.5 -35 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.7 -33.3 18.5
vertex 2.7 -33.3 19
vertex 3.5 -35 19
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 3.4 -35 19
vertex 1 -35 25
vertex 2.7 -36.7 19
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 2.7 -36.7 19
vertex 1 -35 25
vertex 1 -37.4 19
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 1 -37.4 19
vertex 1 -35 25
vertex -0.7 -36.7 19
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex -0.7 -36.7 19
vertex 1 -35 25
vertex -1.4 -35 19
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex -1.4 -35 19
vertex 1 -35 25
vertex -0.7 -33.3 19
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex -0.7 -33.3 19
vertex 1 -35 25
vertex 1 -32.6 19
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 1 -32.6 19
vertex 1 -35 25
vertex 2.7 -33.3 19
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 2.7 -33.3 19
vertex 1 -35 25
vertex 3.4 -35 19
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 1.1 -35 25.2
vertex 1 -35 26.4
vertex 1.1 -35.1 25.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 1.1 -35.1 25.2
vertex 1 -35 26.4
vertex 1 -35.1 25.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 1 -35.1 25.2
vertex 1 -35 26.4
vertex 0.9 -35.1 25.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 0.9 -35.1 25.2
vertex 1 -35 26.4
vertex 0.9 -35 25.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 0.9 -35 25.2
vertex 1 -35 26.4
vertex 0.9 -34.9 25.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 0.9 -34.9 25.2
vertex 1 -35 26.4
vertex 1 -34.9 25.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 1 -34.9 25.2
vertex 1 -35 26.4
vertex 1.1 -34.9 25.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 1.1 -34.9 25.2
vertex 1 -35 26.4
vertex 1.1 -35 25.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.4 -35 -0.3
vertex 72.7 -36.7 1.5
vertex 72.7 -36.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.4 -35 -0.3
vertex 73.4 -35 1.5
vertex 72.7 -36.7 1.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -36.7 -0.3
vertex 71 -37.4 1.5
vertex 71 -37.4 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -36.7 -0.3
vertex 72.7 -36.7 1.5
vertex 71 -37.4 1.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.4 -0.3
vertex 69.3 -36.7 1.5
vertex 69.3 -36.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.4 -0.3
vertex 71 -37.4 1.5
vertex 69.3 -36.7 1.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -36.7 -0.3
vertex 68.6 -35 1.5
vertex 68.6 -35 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -36.7 -0.3
vertex 69.3 -36.7 1.5
vertex 68.6 -35 1.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -35 -0.3
vertex 69.3 -33.3 1.5
vertex 69.3 -33.3 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -35 -0.3
vertex 68.6 -35 1.5
vertex 69.3 -33.3 1.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 -33.3 -0.3
vertex 71 -32.6 1.5
vertex 71 -32.6 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 -33.3 -0.3
vertex 69.3 -33.3 1.5
vertex 71 -32.6 1.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.6 -0.3
vertex 72.7 -33.3 1.5
vertex 72.7 -33.3 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.6 -0.3
vertex 71 -32.6 1.5
vertex 72.7 -33.3 1.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 -33.3 -0.3
vertex 73.4 -35 1.5
vertex 73.4 -35 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 -33.3 -0.3
vertex 72.7 -33.3 1.5
vertex 73.4 -35 1.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.1 -35 -0.3
vertex 72.5 -36.5 18.5
vertex 72.5 -36.5 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.1 -35 -0.3
vertex 73.1 -35 18.5
vertex 72.5 -36.5 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.5 -36.5 -0.3
vertex 71 -37.1 18.5
vertex 71 -37.1 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.5 -36.5 -0.3
vertex 72.5 -36.5 18.5
vertex 71 -37.1 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.1 -0.3
vertex 69.5 -36.5 18.5
vertex 69.5 -36.5 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.1 -0.3
vertex 71 -37.1 18.5
vertex 69.5 -36.5 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.5 -36.5 -0.3
vertex 68.9 -35 18.5
vertex 68.9 -35 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.5 -36.5 -0.3
vertex 69.5 -36.5 18.5
vertex 68.9 -35 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.9 -35 -0.3
vertex 69.5 -33.5 18.5
vertex 69.5 -33.5 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.9 -35 -0.3
vertex 68.9 -35 18.5
vertex 69.5 -33.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.5 -33.5 -0.3
vertex 71 -32.9 18.5
vertex 71 -32.9 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.5 -33.5 -0.3
vertex 69.5 -33.5 18.5
vertex 71 -32.9 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.9 -0.3
vertex 72.5 -33.5 18.5
vertex 72.5 -33.5 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.9 -0.3
vertex 71 -32.9 18.5
vertex 72.5 -33.5 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.5 -33.5 -0.3
vertex 73.1 -35 18.5
vertex 73.1 -35 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.5 -33.5 -0.3
vertex 72.5 -33.5 18.5
vertex 73.1 -35 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -35 1.4
vertex 72.6 -36.6 1.7
vertex 72.6 -36.6 1.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -35 1.4
vertex 73.3 -35 1.7
vertex 72.6 -36.6 1.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -36.6 1.4
vertex 71 -37.3 1.7
vertex 71 -37.3 1.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -36.6 1.4
vertex 72.6 -36.6 1.7
vertex 71 -37.3 1.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.3 1.4
vertex 69.4 -36.6 1.7
vertex 69.4 -36.6 1.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.3 1.4
vertex 71 -37.3 1.7
vertex 69.4 -36.6 1.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -36.6 1.4
vertex 68.7 -35 1.7
vertex 68.7 -35 1.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -36.6 1.4
vertex 69.4 -36.6 1.7
vertex 68.7 -35 1.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -35 1.4
vertex 69.4 -33.4 1.7
vertex 69.4 -33.4 1.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -35 1.4
vertex 68.7 -35 1.7
vertex 69.4 -33.4 1.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 -33.4 1.4
vertex 71 -32.7 1.7
vertex 71 -32.7 1.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 -33.4 1.4
vertex 69.4 -33.4 1.7
vertex 71 -32.7 1.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.7 1.4
vertex 72.6 -33.4 1.7
vertex 72.6 -33.4 1.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.7 1.4
vertex 71 -32.7 1.7
vertex 72.6 -33.4 1.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 -33.4 1.4
vertex 73.3 -35 1.7
vertex 73.3 -35 1.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 -33.4 1.4
vertex 72.6 -33.4 1.7
vertex 73.3 -35 1.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -35 8.9
vertex 72.6 -36.6 9.2
vertex 72.6 -36.6 8.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -35 8.9
vertex 73.3 -35 9.2
vertex 72.6 -36.6 9.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -36.6 8.9
vertex 71 -37.3 9.2
vertex 71 -37.3 8.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -36.6 8.9
vertex 72.6 -36.6 9.2
vertex 71 -37.3 9.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.3 8.9
vertex 69.4 -36.6 9.2
vertex 69.4 -36.6 8.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.3 8.9
vertex 71 -37.3 9.2
vertex 69.4 -36.6 9.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -36.6 8.9
vertex 68.7 -35 9.2
vertex 68.7 -35 8.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -36.6 8.9
vertex 69.4 -36.6 9.2
vertex 68.7 -35 9.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -35 8.9
vertex 69.4 -33.4 9.2
vertex 69.4 -33.4 8.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -35 8.9
vertex 68.7 -35 9.2
vertex 69.4 -33.4 9.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 -33.4 8.9
vertex 71 -32.7 9.2
vertex 71 -32.7 8.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 -33.4 8.9
vertex 69.4 -33.4 9.2
vertex 71 -32.7 9.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.7 8.9
vertex 72.6 -33.4 9.2
vertex 72.6 -33.4 8.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.7 8.9
vertex 71 -32.7 9.2
vertex 72.6 -33.4 9.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 -33.4 8.9
vertex 73.3 -35 9.2
vertex 73.3 -35 8.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 -33.4 8.9
vertex 72.6 -33.4 9.2
vertex 73.3 -35 9.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -35 15.4
vertex 72.6 -36.6 15.7
vertex 72.6 -36.6 15.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.3 -35 15.4
vertex 73.3 -35 15.7
vertex 72.6 -36.6 15.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -36.6 15.4
vertex 71 -37.3 15.7
vertex 71 -37.3 15.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.6 -36.6 15.4
vertex 72.6 -36.6 15.7
vertex 71 -37.3 15.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.3 15.4
vertex 69.4 -36.6 15.7
vertex 69.4 -36.6 15.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.3 15.4
vertex 71 -37.3 15.7
vertex 69.4 -36.6 15.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -36.6 15.4
vertex 68.7 -35 15.7
vertex 68.7 -35 15.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.4 -36.6 15.4
vertex 69.4 -36.6 15.7
vertex 68.7 -35 15.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -35 15.4
vertex 69.4 -33.4 15.7
vertex 69.4 -33.4 15.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.7 -35 15.4
vertex 68.7 -35 15.7
vertex 69.4 -33.4 15.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 -33.4 15.4
vertex 71 -32.7 15.7
vertex 71 -32.7 15.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.4 -33.4 15.4
vertex 69.4 -33.4 15.7
vertex 71 -32.7 15.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.7 15.4
vertex 72.6 -33.4 15.7
vertex 72.6 -33.4 15.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.7 15.4
vertex 71 -32.7 15.7
vertex 72.6 -33.4 15.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 -33.4 15.4
vertex 73.3 -35 15.7
vertex 73.3 -35 15.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.6 -33.4 15.4
vertex 72.6 -33.4 15.7
vertex 73.3 -35 15.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.5 -35 18.5
vertex 72.7 -36.7 19
vertex 72.7 -36.7 18.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 73.5 -35 18.5
vertex 73.5 -35 19
vertex 72.7 -36.7 19
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -36.7 18.5
vertex 71 -37.4 19
vertex 71 -37.4 18.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 72.7 -36.7 18.5
vertex 72.7 -36.7 19
vertex 71 -37.4 19
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.4 18.5
vertex 69.3 -36.7 19
vertex 69.3 -36.7 18.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 71 -37.4 18.5
vertex 71 -37.4 19
vertex 69.3 -36.7 19
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -36.7 18.5
vertex 68.6 -35 19
vertex 68.6 -35 18.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.3 -36.7 18.5
vertex 69.3 -36.7 19
vertex 68.6 -35 19
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -35 18.5
vertex 69.3 -33.3 19
vertex 69.3 -33.3 18.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.6 -35 18.5
vertex 68.6 -35 19
vertex 69.3 -33.3 19
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 -33.3 18.5
vertex 71 -32.5 19
vertex 71 -32.5 18.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.3 -33.3 18.5
vertex 69.3 -33.3 19
vertex 71 -32.5 19
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.5 18.5
vertex 72.7 -33.3 19
vertex 72.7 -33.3 18.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 71 -32.5 18.5
vertex 71 -32.5 19
vertex 72.7 -33.3 19
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 -33.3 18.5
vertex 73.5 -35 19
vertex 73.5 -35 18.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 72.7 -33.3 18.5
vertex 72.7 -33.3 19
vertex 73.5 -35 19
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 73.4 -35 19
vertex 71 -35 25
vertex 72.7 -36.7 19
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 72.7 -36.7 19
vertex 71 -35 25
vertex 71 -37.4 19
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 71 -37.4 19
vertex 71 -35 25
vertex 69.3 -36.7 19
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex 69.3 -36.7 19
vertex 71 -35 25
vertex 68.6 -35 19
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex 68.6 -35 19
vertex 71 -35 25
vertex 69.3 -33.3 19
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex 69.3 -33.3 19
vertex 71 -35 25
vertex 71 -32.6 19
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 71 -32.6 19
vertex 71 -35 25
vertex 72.7 -33.3 19
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 72.7 -33.3 19
vertex 71 -35 25
vertex 73.4 -35 19
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 71.1 -35 25.2
vertex 71 -35 26.4
vertex 71.1 -35.1 25.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 71.1 -35.1 25.2
vertex 71 -35 26.4
vertex 71 -35.1 25.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 71 -35.1 25.2
vertex 71 -35 26.4
vertex 70.9 -35.1 25.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 70.9 -35.1 25.2
vertex 71 -35 26.4
vertex 70.9 -35 25.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 70.9 -35 25.2
vertex 71 -35 26.4
vertex 70.9 -34.9 25.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 70.9 -34.9 25.2
vertex 71 -35 26.4
vertex 71 -34.9 25.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 71 -34.9 25.2
vertex 71 -35 26.4
vertex 71.1 -34.9 25.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 71.1 -34.9 25.2
vertex 71 -35 26.4
vertex 71.1 -35 25.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 30.5 -35.5 7.7
vertex 41.5 -44.5 7.7
vertex 41.5 -35.5 7.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 30.5 -35.5 7.7
vertex 30.5 -44.5 7.7
vertex 41.5 -44.5 7.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 30.5 -35.5 6.7
vertex 30.5 -44.5 7.7
vertex 30.5 -35.5 7.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 30.5 -35.5 6.7
vertex 30.5 -44.5 6.7
vertex 30.5 -44.5 7.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 41.5 -35.5 6.7
vertex 41.5 -44.5 7.7
vertex 41.5 -44.5 6.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 41.5 -35.5 6.7
vertex 41.5 -35.5 7.7
vertex 41.5 -44.5 7.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 30.5 -35.5 6.7
vertex 41.5 -35.5 7.7
vertex 41.5 -35.5 6.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 30.5 -35.5 6.7
vertex 30.5 -35.5 7.7
vertex 41.5 -35.5 7.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 30.5 -44.5 6.7
vertex 41.5 -44.5 7.7
vertex 30.5 -44.5 7.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 30.5 -44.5 6.7
vertex 41.5 -44.5 6.7
vertex 41.5 -44.5 7.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 31.3 -36.3 8.9
vertex 40.7 -43.7 8.9
vertex 40.7 -36.3 8.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 31.3 -36.3 8.9
vertex 31.3 -43.7 8.9
vertex 40.7 -43.7 8.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 31.3 -36.3 7.7
vertex 31.3 -43.7 8.9
vertex 31.3 -36.3 8.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 31.3 -36.3 7.7
vertex 31.3 -43.7 7.7
vertex 31.3 -43.7 8.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 40.7 -36.3 7.7
vertex 40.7 -43.7 8.9
vertex 40.7 -43.7 7.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 40.7 -36.3 7.7
vertex 40.7 -36.3 8.9
vertex 40.7 -43.7 8.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 31.3 -36.3 7.7
vertex 40.7 -36.3 8.9
vertex 40.7 -36.3 7.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 31.3 -36.3 7.7
vertex 31.3 -36.3 8.9
vertex 40.7 -36.3 8.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 31.3 -43.7 7.7
vertex 40.7 -43.7 8.9
vertex 31.3 -43.7 8.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 31.3 -43.7 7.7
vertex 40.7 -43.7 7.7
vertex 40.7 -43.7 8.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 32.5 -37.5 10.1
vertex 39.5 -42.5 10.1
vertex 39.5 -37.5 10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 32.5 -37.5 10.1
vertex 32.5 -42.5 10.1
vertex 39.5 -42.5 10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 32.5 -37.5 8.9
vertex 32.5 -42.5 10.1
vertex 32.5 -37.5 10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 32.5 -37.5 8.9
vertex 32.5 -42.5 8.9
vertex 32.5 -42.5 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.5 -37.5 8.9
vertex 39.5 -42.5 10.1
vertex 39.5 -42.5 8.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.5 -37.5 8.9
vertex 39.5 -37.5 10.1
vertex 39.5 -42.5 10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32.5 -37.5 8.9
vertex 39.5 -37.5 10.1
vertex 39.5 -37.5 8.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32.5 -37.5 8.9
vertex 32.5 -37.5 10.1
vertex 39.5 -37.5 10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 32.5 -42.5 8.9
vertex 39.5 -42.5 10.1
vertex 32.5 -42.5 10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 32.5 -42.5 8.9
vertex 39.5 -42.5 8.9
vertex 39.5 -42.5 10.1
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 38 -40 10.1
vertex 36 -40 15.1
vertex 37.4 -41.4 10.1
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 37.4 -41.4 10.1
vertex 36 -40 15.1
vertex 36 -42 10.1
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 36 -42 10.1
vertex 36 -40 15.1
vertex 34.6 -41.4 10.1
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex 34.6 -41.4 10.1
vertex 36 -40 15.1
vertex 34 -40 10.1
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex 34 -40 10.1
vertex 36 -40 15.1
vertex 34.6 -38.6 10.1
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex 34.6 -38.6 10.1
vertex 36 -40 15.1
vertex 36 -38 10.1
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 36 -38 10.1
vertex 36 -40 15.1
vertex 37.4 -38.6 10.1
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 37.4 -38.6 10.1
vertex 36 -40 15.1
vertex 38 -40 10.1
endloop
endfacet
facet normal 0.7 0.3 0.6
outer loop
vertex -714 725 184
vertex -714 675 208.6
vertex -664 725 125.2
endloop
endfacet
facet normal 0.8 0.2 0.6
outer loop
vertex -664 725 125.2
vertex -714 675 208.6
vertex -664 675 138.5
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -664 725 125.2
vertex -664 675 138.5
vertex -614 725 111.8
endloop
endfacet
facet normal 0.6 -0.2 0.7
outer loop
vertex -614 725 111.8
vertex -664 675 138.5
vertex -614 675 96.7
endloop
endfacet
facet normal 0.7 -0.2 0.7
outer loop
vertex -614 725 111.8
vertex -614 675 96.7
vertex -564 725 66.9
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -564 725 66.9
vertex -614 675 96.7
vertex -564 675 92.4
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex -564 725 66.9
vertex -564 675 92.4
vertex -514 725 71.9
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -514 725 71.9
vertex -564 675 92.4
vertex -514 675 96.5
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -514 725 71.9
vertex -514 675 96.5
vertex -464 725 60
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -464 725 60
vertex -514 675 96.5
vertex -464 675 76.3
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -464 725 60
vertex -464 675 76.3
vertex -414 725 43
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -414 725 43
vertex -464 675 76.3
vertex -414 675 68.7
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex -414 725 43
vertex -414 675 68.7
vertex -364 725 78
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -364 725 78
vertex -414 675 68.7
vertex -364 675 73.1
endloop
endfacet
facet normal -0.7 -0.1 0.7
outer loop
vertex -364 725 78
vertex -364 675 73.1
vertex -314 725 127
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex -314 725 127
vertex -364 675 73.1
vertex -314 675 106.4
endloop
endfacet
facet normal 0.4 -0.3 0.8
outer loop
vertex -314 725 127
vertex -314 675 106.4
vertex -264 725 102.7
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -264 725 102.7
vertex -314 675 106.4
vertex -264 675 93.8
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -264 725 102.7
vertex -264 675 93.8
vertex -214 725 81.6
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -214 725 81.6
vertex -264 675 93.8
vertex -214 675 71.5
endloop
endfacet
facet normal 0.5 -0.2 0.8
outer loop
vertex -214 725 81.6
vertex -214 675 71.5
vertex -164 725 48.9
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -164 725 48.9
vertex -214 675 71.5
vertex -164 675 47.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -164 725 48.9
vertex -164 675 47.6
vertex -114 725 45.6
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -114 725 45.6
vertex -164 675 47.6
vertex -114 675 32.2
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -114 725 45.6
vertex -114 675 32.2
vertex -64 725 43.5
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -64 725 43.5
vertex -114 675 32.2
vertex -64 675 35
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -64 725 43.5
vertex -64 675 35
vertex -14 725 39.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -14 725 39.1
vertex -64 675 35
vertex -14 675 40.4
endloop
endfacet
facet normal -0.5 0 0.9
outer loop
vertex -14 725 39.1
vertex -14 675 40.4
vertex 36 725 68
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 36 725 68
vertex -14 675 40.4
vertex 36 675 47.1
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 36 725 68
vertex 36 675 47.1
vertex 86 725 61.5
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex 86 725 61.5
vertex 36 675 47.1
vertex 86 675 44.1
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex 86 725 61.5
vertex 86 675 44.1
vertex 136 725 88.2
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 136 725 88.2
vertex 86 675 44.1
vertex 136 675 66
endloop
endfacet
facet normal -0.6 -0.3 0.8
outer loop
vertex 136 725 88.2
vertex 136 675 66
vertex 186 725 125.4
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 186 725 125.4
vertex 136 675 66
vertex 186 675 105.5
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 186 725 125.4
vertex 186 675 105.5
vertex 236 725 143.2
endloop
endfacet
facet normal -0.5 -0.1 0.8
outer loop
vertex 236 725 143.2
vertex 186 675 105.5
vertex 236 675 137
endloop
endfacet
facet normal -0.7 -0.1 0.7
outer loop
vertex 236 725 143.2
vertex 236 675 137
vertex 286 725 192.3
endloop
endfacet
facet normal -0.8 0.2 0.6
outer loop
vertex 286 725 192.3
vertex 236 675 137
vertex 286 675 205.9
endloop
endfacet
facet normal -0.9 0.1 0.5
outer loop
vertex 286 725 192.3
vertex 286 675 205.9
vertex 336 725 279.8
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 336 725 279.8
vertex 286 675 205.9
vertex 336 675 259.2
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 336 725 279.8
vertex 336 675 259.2
vertex 386 725 298.9
endloop
endfacet
facet normal -0.6 -0.1 0.8
outer loop
vertex 386 725 298.9
vertex 336 675 259.2
vertex 386 675 295.3
endloop
endfacet
facet normal -0.3 -0.1 1
outer loop
vertex 386 725 298.9
vertex 386 675 295.3
vertex 436 725 313.1
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 436 725 313.1
vertex 386 675 295.3
vertex 436 675 293
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 436 725 313.1
vertex 436 675 293
vertex 486 725 355.1
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 486 725 355.1
vertex 436 675 293
vertex 486 675 332.8
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 486 725 355.1
vertex 486 675 332.8
vertex 536 725 379.9
endloop
endfacet
facet normal -0.7 0 0.7
outer loop
vertex 536 725 379.9
vertex 486 675 332.8
vertex 536 675 379.7
endloop
endfacet
facet normal -0.7 0 0.7
outer loop
vertex 536 725 379.9
vertex 536 675 379.7
vertex 586 725 432
endloop
endfacet
facet normal -0.7 -0.1 0.7
outer loop
vertex 586 725 432
vertex 536 675 379.7
vertex 586 675 427.9
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 586 725 432
vertex 586 675 427.9
vertex 636 725 450
endloop
endfacet
facet normal -0.6 0.2 0.8
outer loop
vertex 636 725 450
vertex 586 675 427.9
vertex 636 675 464.7
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex 636 725 450
vertex 636 675 464.7
vertex 686 725 445.7
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 686 725 445.7
vertex 636 675 464.7
vertex 686 675 467.4
endloop
endfacet
facet normal -0.7 0.3 0.6
outer loop
vertex 686 725 445.7
vertex 686 675 467.4
vertex 736 725 505.4
endloop
endfacet
facet normal -0.7 0.3 0.6
outer loop
vertex 736 725 505.4
vertex 686 675 467.4
vertex 736 675 527.1
endloop
endfacet
facet normal 0.4 0.4 0.9
outer loop
vertex 736 725 505.4
vertex 736 675 527.1
vertex 786 725 484.5
endloop
endfacet
facet normal 0.6 0.1 0.8
outer loop
vertex 786 725 484.5
vertex 736 675 527.1
vertex 786 675 489.5
endloop
endfacet
facet normal 0.8 -0.2 0.6
outer loop
vertex -714 675 208.6
vertex -714 625 192.1
vertex -664 675 138.5
endloop
endfacet
facet normal 0.4 0.4 0.8
outer loop
vertex -664 675 138.5
vertex -714 625 192.1
vertex -664 625 164.6
endloop
endfacet
facet normal 0.6 0.4 0.7
outer loop
vertex -664 675 138.5
vertex -664 625 164.6
vertex -614 675 96.7
endloop
endfacet
facet normal 0.5 0.5 0.7
outer loop
vertex -614 675 96.7
vertex -664 625 164.6
vertex -614 625 130.3
endloop
endfacet
facet normal 0.1 0.6 0.8
outer loop
vertex -614 675 96.7
vertex -614 625 130.3
vertex -564 675 92.4
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -564 675 92.4
vertex -614 625 130.3
vertex -564 625 109.8
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -564 675 92.4
vertex -564 625 109.8
vertex -514 675 96.5
endloop
endfacet
facet normal -0.2 0.5 0.9
outer loop
vertex -514 675 96.5
vertex -564 625 109.8
vertex -514 625 122.8
endloop
endfacet
facet normal 0.3 0.4 0.8
outer loop
vertex -514 675 96.5
vertex -514 625 122.8
vertex -464 675 76.3
endloop
endfacet
facet normal 0.3 0.4 0.8
outer loop
vertex -464 675 76.3
vertex -514 625 122.8
vertex -464 625 102.3
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -464 675 76.3
vertex -464 625 102.3
vertex -414 675 68.7
endloop
endfacet
facet normal -0.1 0.6 0.8
outer loop
vertex -414 675 68.7
vertex -464 625 102.3
vertex -414 625 108.7
endloop
endfacet
facet normal -0.1 0.6 0.8
outer loop
vertex -414 675 68.7
vertex -414 625 108.7
vertex -364 675 73.1
endloop
endfacet
facet normal -0.1 0.7 0.8
outer loop
vertex -364 675 73.1
vertex -414 625 108.7
vertex -364 625 116.5
endloop
endfacet
facet normal -0.4 0.6 0.7
outer loop
vertex -364 675 73.1
vertex -364 625 116.5
vertex -314 675 106.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -314 675 106.4
vertex -364 625 116.5
vertex -314 625 107.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -314 675 106.4
vertex -314 625 107.9
vertex -264 675 93.8
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -264 675 93.8
vertex -314 625 107.9
vertex -264 625 85.6
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -264 675 93.8
vertex -264 625 85.6
vertex -214 675 71.5
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -214 675 71.5
vertex -264 625 85.6
vertex -214 625 68.4
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -214 675 71.5
vertex -214 625 68.4
vertex -164 675 47.6
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -164 675 47.6
vertex -214 625 68.4
vertex -164 625 59
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -164 675 47.6
vertex -164 625 59
vertex -114 675 32.2
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -114 675 32.2
vertex -164 625 59
vertex -114 625 43.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -114 675 32.2
vertex -114 625 43.4
vertex -64 675 35
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -64 675 35
vertex -114 625 43.4
vertex -64 625 34.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -64 675 35
vertex -64 625 34.7
vertex -14 675 40.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -14 675 40.4
vertex -64 625 34.7
vertex -14 625 41.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -14 675 40.4
vertex -14 625 41.3
vertex 36 675 47.1
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 36 675 47.1
vertex -14 625 41.3
vertex 36 625 50
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 36 675 47.1
vertex 36 625 50
vertex 86 675 44.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 675 44.1
vertex 36 625 50
vertex 86 625 49
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 86 675 44.1
vertex 86 625 49
vertex 136 675 66
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 136 675 66
vertex 86 625 49
vertex 136 625 71.4
endloop
endfacet
facet normal -0.6 0.1 0.8
outer loop
vertex 136 675 66
vertex 136 625 71.4
vertex 186 675 105.5
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 186 675 105.5
vertex 136 625 71.4
vertex 186 625 95.8
endloop
endfacet
facet normal -0.5 -0.2 0.8
outer loop
vertex 186 675 105.5
vertex 186 625 95.8
vertex 236 675 137
endloop
endfacet
facet normal -0.7 0 0.8
outer loop
vertex 236 675 137
vertex 186 625 95.8
vertex 236 625 139.1
endloop
endfacet
facet normal -0.8 0 0.6
outer loop
vertex 236 675 137
vertex 236 625 139.1
vertex 286 675 205.9
endloop
endfacet
facet normal -0.7 -0.2 0.7
outer loop
vertex 286 675 205.9
vertex 236 625 139.1
vertex 286 625 191.2
endloop
endfacet
facet normal -0.7 -0.2 0.7
outer loop
vertex 286 675 205.9
vertex 286 625 191.2
vertex 336 675 259.2
endloop
endfacet
facet normal -0.8 -0.1 0.6
outer loop
vertex 336 675 259.2
vertex 286 625 191.2
vertex 336 625 253.2
endloop
endfacet
facet normal -0.6 -0.1 0.8
outer loop
vertex 336 675 259.2
vertex 336 625 253.2
vertex 386 675 295.3
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 386 675 295.3
vertex 336 625 253.2
vertex 386 625 259
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex 386 675 295.3
vertex 386 625 259
vertex 436 675 293
endloop
endfacet
facet normal -0.8 0.4 0.5
outer loop
vertex 436 675 293
vertex 386 625 259
vertex 436 625 333.7
endloop
endfacet
facet normal -0.5 0.5 0.7
outer loop
vertex 436 675 293
vertex 436 625 333.7
vertex 486 675 332.8
endloop
endfacet
facet normal -0.5 0.5 0.7
outer loop
vertex 486 675 332.8
vertex 436 625 333.7
vertex 486 625 372.7
endloop
endfacet
facet normal -0.6 0.5 0.6
outer loop
vertex 486 675 332.8
vertex 486 625 372.7
vertex 536 675 379.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 536 675 379.7
vertex 486 625 372.7
vertex 536 625 383
endloop
endfacet
facet normal -0.7 0 0.7
outer loop
vertex 536 675 379.7
vertex 536 625 383
vertex 586 675 427.9
endloop
endfacet
facet normal -0.7 0.2 0.6
outer loop
vertex 586 675 427.9
vertex 536 625 383
vertex 586 625 440.8
endloop
endfacet
facet normal -0.6 0.2 0.8
outer loop
vertex 586 675 427.9
vertex 586 625 440.8
vertex 636 675 464.7
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 636 675 464.7
vertex 586 625 440.8
vertex 636 625 452.5
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 636 675 464.7
vertex 636 625 452.5
vertex 686 675 467.4
endloop
endfacet
facet normal -0.6 0.4 0.7
outer loop
vertex 686 675 467.4
vertex 636 625 452.5
vertex 686 625 499.7
endloop
endfacet
facet normal -0.7 0.4 0.6
outer loop
vertex 686 675 467.4
vertex 686 625 499.7
vertex 736 675 527.1
endloop
endfacet
facet normal 0.6 -0.8 0.3
outer loop
vertex 736 675 527.1
vertex 686 625 499.7
vertex 736 625 414.3
endloop
endfacet
facet normal 0.3 -0.9 0.4
outer loop
vertex 736 675 527.1
vertex 736 625 414.3
vertex 786 675 489.5
endloop
endfacet
facet normal 0.1 -0.8 0.5
outer loop
vertex 786 675 489.5
vertex 736 625 414.3
vertex 786 625 408.8
endloop
endfacet
facet normal 0.3 -0.7 0.6
outer loop
vertex -714 625 192.1
vertex -714 575 132.3
vertex -664 625 164.6
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex -664 625 164.6
vertex -714 575 132.3
vertex -664 575 148.6
endloop
endfacet
facet normal 0.5 -0.3 0.8
outer loop
vertex -664 625 164.6
vertex -664 575 148.6
vertex -614 625 130.3
endloop
endfacet
facet normal 0.6 -0.3 0.8
outer loop
vertex -614 625 130.3
vertex -664 575 148.6
vertex -614 575 111.8
endloop
endfacet
facet normal 0.4 -0.3 0.9
outer loop
vertex -614 625 130.3
vertex -614 575 111.8
vertex -564 625 109.8
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -564 625 109.8
vertex -614 575 111.8
vertex -564 575 87.8
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex -564 625 109.8
vertex -564 575 87.8
vertex -514 625 122.8
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex -514 625 122.8
vertex -564 575 87.8
vertex -514 575 94.6
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -514 625 122.8
vertex -514 575 94.6
vertex -464 625 102.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -464 625 102.3
vertex -514 575 94.6
vertex -464 575 100.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -464 625 102.3
vertex -464 575 100.4
vertex -414 625 108.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -414 625 108.7
vertex -464 575 100.4
vertex -414 575 105.4
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -414 625 108.7
vertex -414 575 105.4
vertex -364 625 116.5
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -364 625 116.5
vertex -414 575 105.4
vertex -364 575 94.9
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -364 625 116.5
vertex -364 575 94.9
vertex -314 625 107.9
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -314 625 107.9
vertex -364 575 94.9
vertex -314 575 86.1
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -314 625 107.9
vertex -314 575 86.1
vertex -264 625 85.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -264 625 85.6
vertex -314 575 86.1
vertex -264 575 80.9
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -264 625 85.6
vertex -264 575 80.9
vertex -214 625 68.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -214 625 68.4
vertex -264 575 80.9
vertex -214 575 69.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -214 625 68.4
vertex -214 575 69.1
vertex -164 625 59
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -164 625 59
vertex -214 575 69.1
vertex -164 575 65.2
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -164 625 59
vertex -164 575 65.2
vertex -114 625 43.4
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -114 625 43.4
vertex -164 575 65.2
vertex -114 575 47.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -114 625 43.4
vertex -114 575 47.9
vertex -64 625 34.7
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -64 625 34.7
vertex -114 575 47.9
vertex -64 575 54.6
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -64 625 34.7
vertex -64 575 54.6
vertex -14 625 41.3
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -14 625 41.3
vertex -64 575 54.6
vertex -14 575 51.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -14 625 41.3
vertex -14 575 51.3
vertex 36 625 50
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 36 625 50
vertex -14 575 51.3
vertex 36 575 63.3
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 36 625 50
vertex 36 575 63.3
vertex 86 625 49
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 86 625 49
vertex 36 575 63.3
vertex 86 575 60.4
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 86 625 49
vertex 86 575 60.4
vertex 136 625 71.4
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 136 625 71.4
vertex 86 575 60.4
vertex 136 575 76.3
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 136 625 71.4
vertex 136 575 76.3
vertex 186 625 95.8
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 186 625 95.8
vertex 136 575 76.3
vertex 186 575 79.6
endloop
endfacet
facet normal -0.6 -0.2 0.7
outer loop
vertex 186 625 95.8
vertex 186 575 79.6
vertex 236 625 139.1
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 236 625 139.1
vertex 186 575 79.6
vertex 236 575 114.5
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 236 625 139.1
vertex 236 575 114.5
vertex 286 625 191.2
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 286 625 191.2
vertex 236 575 114.5
vertex 286 575 169.8
endloop
endfacet
facet normal -0.8 -0.3 0.6
outer loop
vertex 286 625 191.2
vertex 286 575 169.8
vertex 336 625 253.2
endloop
endfacet
facet normal -0.4 -0.6 0.6
outer loop
vertex 336 625 253.2
vertex 286 575 169.8
vertex 336 575 202.9
endloop
endfacet
facet normal -0.1 -0.7 0.7
outer loop
vertex 336 625 253.2
vertex 336 575 202.9
vertex 386 625 259
endloop
endfacet
facet normal -0.7 -0.1 0.7
outer loop
vertex 386 625 259
vertex 336 575 202.9
vertex 386 575 253.8
endloop
endfacet
facet normal -0.8 -0.1 0.6
outer loop
vertex 386 625 259
vertex 386 575 253.8
vertex 436 625 333.7
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 436 625 333.7
vertex 386 575 253.8
vertex 436 575 308.9
endloop
endfacet
facet normal -0.6 -0.4 0.7
outer loop
vertex 436 625 333.7
vertex 436 575 308.9
vertex 486 625 372.7
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 486 625 372.7
vertex 436 575 308.9
vertex 486 575 326.8
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 486 625 372.7
vertex 486 575 326.8
vertex 536 625 383
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 536 625 383
vertex 486 575 326.8
vertex 536 575 347.5
endloop
endfacet
facet normal -0.7 -0.4 0.6
outer loop
vertex 536 625 383
vertex 536 575 347.5
vertex 586 625 440.8
endloop
endfacet
facet normal -0.3 -0.8 0.6
outer loop
vertex 586 625 440.8
vertex 536 575 347.5
vertex 586 575 371.5
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 586 625 440.8
vertex 586 575 371.5
vertex 636 625 452.5
endloop
endfacet
facet normal -0.4 -0.7 0.6
outer loop
vertex 636 625 452.5
vertex 586 575 371.5
vertex 636 575 400.8
endloop
endfacet
facet normal -0.5 -0.6 0.6
outer loop
vertex 636 625 452.5
vertex 636 575 400.8
vertex 686 625 499.7
endloop
endfacet
facet normal 0.2 -0.9 0.4
outer loop
vertex 686 625 499.7
vertex 636 575 400.8
vertex 686 575 374.4
endloop
endfacet
facet normal 0.5 -0.8 0.3
outer loop
vertex 686 625 499.7
vertex 686 575 374.4
vertex 736 625 414.3
endloop
endfacet
facet normal 0.4 -0.8 0.5
outer loop
vertex 736 625 414.3
vertex 686 575 374.4
vertex 736 575 329.7
endloop
endfacet
facet normal 0.1 -0.9 0.5
outer loop
vertex 736 625 414.3
vertex 736 575 329.7
vertex 786 625 408.8
endloop
endfacet
facet normal -0.2 -0.8 0.6
outer loop
vertex 786 625 408.8
vertex 736 575 329.7
vertex 786 575 344.2
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex -714 575 132.3
vertex -714 525 105.7
vertex -664 575 148.6
endloop
endfacet
facet normal -0.6 -0.2 0.8
outer loop
vertex -664 575 148.6
vertex -714 525 105.7
vertex -664 525 139.3
endloop
endfacet
facet normal 0.6 -0.1 0.8
outer loop
vertex -664 575 148.6
vertex -664 525 139.3
vertex -614 575 111.8
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -614 575 111.8
vertex -664 525 139.3
vertex -614 525 114.2
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -614 575 111.8
vertex -614 525 114.2
vertex -564 575 87.8
endloop
endfacet
facet normal 0.6 -0.1 0.8
outer loop
vertex -564 575 87.8
vertex -614 525 114.2
vertex -564 525 79
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -564 575 87.8
vertex -564 525 79
vertex -514 575 94.6
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -514 575 94.6
vertex -564 525 79
vertex -514 525 71.4
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex -514 575 94.6
vertex -514 525 71.4
vertex -464 575 100.4
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex -464 575 100.4
vertex -514 525 71.4
vertex -464 525 69.9
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex -464 575 100.4
vertex -464 525 69.9
vertex -414 575 105.4
endloop
endfacet
facet normal 0.1 -0.7 0.7
outer loop
vertex -414 575 105.4
vertex -464 525 69.9
vertex -414 525 59.9
endloop
endfacet
facet normal 0.2 -0.7 0.7
outer loop
vertex -414 575 105.4
vertex -414 525 59.9
vertex -364 575 94.9
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex -364 575 94.9
vertex -414 525 59.9
vertex -364 525 60.5
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex -364 575 94.9
vertex -364 525 60.5
vertex -314 575 86.1
endloop
endfacet
facet normal 0.2 -0.6 0.8
outer loop
vertex -314 575 86.1
vertex -364 525 60.5
vertex -314 525 50.9
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex -314 575 86.1
vertex -314 525 50.9
vertex -264 575 80.9
endloop
endfacet
facet normal -0.5 0 0.9
outer loop
vertex -264 575 80.9
vertex -314 525 50.9
vertex -264 525 79.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -264 575 80.9
vertex -264 525 79.7
vertex -214 575 69.1
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -214 575 69.1
vertex -264 525 79.7
vertex -214 525 56.7
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -214 575 69.1
vertex -214 525 56.7
vertex -164 575 65.2
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -164 575 65.2
vertex -214 525 56.7
vertex -164 525 50.5
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -164 575 65.2
vertex -164 525 50.5
vertex -114 575 47.9
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -114 575 47.9
vertex -164 525 50.5
vertex -114 525 42.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -114 575 47.9
vertex -114 525 42.7
vertex -64 575 54.6
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -64 575 54.6
vertex -114 525 42.7
vertex -64 525 41.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -64 575 54.6
vertex -64 525 41.9
vertex -14 575 51.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -14 575 51.3
vertex -64 525 41.9
vertex -14 525 46.3
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -14 575 51.3
vertex -14 525 46.3
vertex 36 575 63.3
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 36 575 63.3
vertex -14 525 46.3
vertex 36 525 55.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 36 575 63.3
vertex 36 525 55.2
vertex 86 575 60.4
endloop
endfacet
facet normal 0.2 -0.3 1
outer loop
vertex 86 575 60.4
vertex 36 525 55.2
vertex 86 525 47
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 86 575 60.4
vertex 86 525 47
vertex 136 575 76.3
endloop
endfacet
facet normal -0.5 -0.1 0.9
outer loop
vertex 136 575 76.3
vertex 86 525 47
vertex 136 525 72.6
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 136 575 76.3
vertex 136 525 72.6
vertex 186 575 79.6
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 186 575 79.6
vertex 136 525 72.6
vertex 186 525 72
endloop
endfacet
facet normal -0.6 -0.1 0.8
outer loop
vertex 186 575 79.6
vertex 186 525 72
vertex 236 575 114.5
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 236 575 114.5
vertex 186 525 72
vertex 236 525 96
endloop
endfacet
facet normal -0.7 -0.2 0.7
outer loop
vertex 236 575 114.5
vertex 236 525 96
vertex 286 575 169.8
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 286 575 169.8
vertex 236 525 96
vertex 286 525 129
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 286 575 169.8
vertex 286 525 129
vertex 336 575 202.9
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 336 575 202.9
vertex 286 525 129
vertex 336 525 159.1
endloop
endfacet
facet normal -0.6 -0.5 0.6
outer loop
vertex 336 575 202.9
vertex 336 525 159.1
vertex 386 575 253.8
endloop
endfacet
facet normal -0.5 -0.6 0.6
outer loop
vertex 386 575 253.8
vertex 336 525 159.1
vertex 386 525 199.7
endloop
endfacet
facet normal -0.6 -0.6 0.5
outer loop
vertex 386 575 253.8
vertex 386 525 199.7
vertex 436 575 308.9
endloop
endfacet
facet normal -0.4 -0.8 0.5
outer loop
vertex 436 575 308.9
vertex 386 525 199.7
vertex 436 525 237.3
endloop
endfacet
facet normal -0.2 -0.8 0.6
outer loop
vertex 436 575 308.9
vertex 436 525 237.3
vertex 486 575 326.8
endloop
endfacet
facet normal -0.2 -0.8 0.6
outer loop
vertex 486 575 326.8
vertex 436 525 237.3
vertex 486 525 257.6
endloop
endfacet
facet normal -0.2 -0.8 0.6
outer loop
vertex 486 575 326.8
vertex 486 525 257.6
vertex 536 575 347.5
endloop
endfacet
facet normal -0.1 -0.9 0.5
outer loop
vertex 536 575 347.5
vertex 486 525 257.6
vertex 536 525 264.2
endloop
endfacet
facet normal -0.2 -0.8 0.5
outer loop
vertex 536 575 347.5
vertex 536 525 264.2
vertex 586 575 371.5
endloop
endfacet
facet normal -0.4 -0.7 0.5
outer loop
vertex 586 575 371.5
vertex 536 525 264.2
vertex 586 525 304.7
endloop
endfacet
facet normal -0.3 -0.8 0.6
outer loop
vertex 586 575 371.5
vertex 586 525 304.7
vertex 636 575 400.8
endloop
endfacet
facet normal 0.1 -0.9 0.4
outer loop
vertex 636 575 400.8
vertex 586 525 304.7
vertex 636 525 298.7
endloop
endfacet
facet normal 0.2 -0.9 0.4
outer loop
vertex 636 575 400.8
vertex 636 525 298.7
vertex 686 575 374.4
endloop
endfacet
facet normal 0.2 -0.9 0.4
outer loop
vertex 686 575 374.4
vertex 636 525 298.7
vertex 686 525 277.2
endloop
endfacet
facet normal 0.4 -0.8 0.4
outer loop
vertex 686 575 374.4
vertex 686 525 277.2
vertex 736 575 329.7
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 736 575 329.7
vertex 686 525 277.2
vertex 736 525 289.4
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 736 575 329.7
vertex 736 525 289.4
vertex 786 575 344.2
endloop
endfacet
facet normal -0.1 -0.7 0.7
outer loop
vertex 786 575 344.2
vertex 736 525 289.4
vertex 786 525 293.3
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex -714 525 105.7
vertex -714 475 85.4
vertex -664 525 139.3
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex -664 525 139.3
vertex -714 475 85.4
vertex -664 475 117.9
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -664 525 139.3
vertex -664 475 117.9
vertex -614 525 114.2
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex -614 525 114.2
vertex -664 475 117.9
vertex -614 475 129.2
endloop
endfacet
facet normal 0.6 0.2 0.8
outer loop
vertex -614 525 114.2
vertex -614 475 129.2
vertex -564 525 79
endloop
endfacet
facet normal 0.7 0.1 0.7
outer loop
vertex -564 525 79
vertex -614 475 129.2
vertex -564 475 82.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -564 525 79
vertex -564 475 82.9
vertex -514 525 71.4
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -514 525 71.4
vertex -564 475 82.9
vertex -514 475 63.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -514 525 71.4
vertex -514 475 63.9
vertex -464 525 69.9
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex -464 525 69.9
vertex -514 475 63.9
vertex -464 475 47.1
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -464 525 69.9
vertex -464 475 47.1
vertex -414 525 59.9
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -414 525 59.9
vertex -464 475 47.1
vertex -414 475 38.1
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex -414 525 59.9
vertex -414 475 38.1
vertex -364 525 60.5
endloop
endfacet
facet normal 0.1 -0.5 0.8
outer loop
vertex -364 525 60.5
vertex -414 475 38.1
vertex -364 475 29.3
endloop
endfacet
facet normal 0.2 -0.5 0.8
outer loop
vertex -364 525 60.5
vertex -364 475 29.3
vertex -314 525 50.9
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex -314 525 50.9
vertex -364 475 29.3
vertex -314 475 48.8
endloop
endfacet
facet normal -0.5 0 0.9
outer loop
vertex -314 525 50.9
vertex -314 475 48.8
vertex -264 525 79.7
endloop
endfacet
facet normal 0 -0.5 0.8
outer loop
vertex -264 525 79.7
vertex -314 475 48.8
vertex -264 475 48.5
endloop
endfacet
facet normal 0.4 -0.5 0.8
outer loop
vertex -264 525 79.7
vertex -264 475 48.5
vertex -214 525 56.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -214 525 56.7
vertex -264 475 48.5
vertex -214 475 52.2
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -214 525 56.7
vertex -214 475 52.2
vertex -164 525 50.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -164 525 50.5
vertex -214 475 52.2
vertex -164 475 52.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -164 525 50.5
vertex -164 475 52.7
vertex -114 525 42.7
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -114 525 42.7
vertex -164 475 52.7
vertex -114 475 38.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -114 525 42.7
vertex -114 475 38.8
vertex -64 525 41.9
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -64 525 41.9
vertex -114 475 38.8
vertex -64 475 49.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -64 525 41.9
vertex -64 475 49.1
vertex -14 525 46.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 525 46.3
vertex -64 475 49.1
vertex -14 475 46.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -14 525 46.3
vertex -14 475 46.9
vertex 36 525 55.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 36 525 55.2
vertex -14 475 46.9
vertex 36 475 45.7
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 36 525 55.2
vertex 36 475 45.7
vertex 86 525 47
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 86 525 47
vertex 36 475 45.7
vertex 86 475 42.7
endloop
endfacet
facet normal -0.5 -0.1 0.9
outer loop
vertex 86 525 47
vertex 86 475 42.7
vertex 136 525 72.6
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 136 525 72.6
vertex 86 475 42.7
vertex 136 475 65.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 136 525 72.6
vertex 136 475 65.4
vertex 186 525 72
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 186 525 72
vertex 136 475 65.4
vertex 186 475 71.5
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 186 525 72
vertex 186 475 71.5
vertex 236 525 96
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 236 525 96
vertex 186 475 71.5
vertex 236 475 77.3
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex 236 525 96
vertex 236 475 77.3
vertex 286 525 129
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 286 525 129
vertex 236 475 77.3
vertex 286 475 104.9
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 286 525 129
vertex 286 475 104.9
vertex 336 525 159.1
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex 336 525 159.1
vertex 286 475 104.9
vertex 336 475 137.3
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 336 525 159.1
vertex 336 475 137.3
vertex 386 525 199.7
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 386 525 199.7
vertex 336 475 137.3
vertex 386 475 157.8
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 386 525 199.7
vertex 386 475 157.8
vertex 436 525 237.3
endloop
endfacet
facet normal -0.3 -0.7 0.6
outer loop
vertex 436 525 237.3
vertex 386 475 157.8
vertex 436 475 180.5
endloop
endfacet
facet normal -0.3 -0.7 0.6
outer loop
vertex 436 525 237.3
vertex 436 475 180.5
vertex 486 525 257.6
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 486 525 257.6
vertex 436 475 180.5
vertex 486 475 214.4
endloop
endfacet
facet normal -0.1 -0.7 0.8
outer loop
vertex 486 525 257.6
vertex 486 475 214.4
vertex 536 525 264.2
endloop
endfacet
facet normal 0 -0.7 0.7
outer loop
vertex 536 525 264.2
vertex 486 475 214.4
vertex 536 475 210.8
endloop
endfacet
facet normal -0.5 -0.6 0.6
outer loop
vertex 536 525 264.2
vertex 536 475 210.8
vertex 586 525 304.7
endloop
endfacet
facet normal -0.1 -0.8 0.5
outer loop
vertex 586 525 304.7
vertex 536 475 210.8
vertex 586 475 223.3
endloop
endfacet
facet normal 0.1 -0.9 0.5
outer loop
vertex 586 525 304.7
vertex 586 475 223.3
vertex 636 525 298.7
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 636 525 298.7
vertex 586 475 223.3
vertex 636 475 276.7
endloop
endfacet
facet normal 0.4 -0.4 0.9
outer loop
vertex 636 525 298.7
vertex 636 475 276.7
vertex 686 525 277.2
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 686 525 277.2
vertex 636 475 276.7
vertex 686 475 285.1
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 686 525 277.2
vertex 686 475 285.1
vertex 736 525 289.4
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex 736 525 289.4
vertex 686 475 285.1
vertex 736 475 268.1
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 736 525 289.4
vertex 736 475 268.1
vertex 786 525 293.3
endloop
endfacet
facet normal 0.2 -0.6 0.8
outer loop
vertex 786 525 293.3
vertex 736 475 268.1
vertex 786 475 254.2
endloop
endfacet
facet normal -0.5 0.1 0.8
outer loop
vertex -714 475 85.4
vertex -714 425 89.4
vertex -664 475 117.9
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex -664 475 117.9
vertex -714 425 89.4
vertex -664 425 92.1
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex -664 475 117.9
vertex -664 425 92.1
vertex -614 475 129.2
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex -614 475 129.2
vertex -664 425 92.1
vertex -614 425 117.8
endloop
endfacet
facet normal 0.7 -0.2 0.7
outer loop
vertex -614 475 129.2
vertex -614 425 117.8
vertex -564 475 82.9
endloop
endfacet
facet normal 0.5 0.1 0.8
outer loop
vertex -564 475 82.9
vertex -614 425 117.8
vertex -564 425 86.3
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -564 475 82.9
vertex -564 425 86.3
vertex -514 475 63.9
endloop
endfacet
facet normal 0.5 -0.2 0.8
outer loop
vertex -514 475 63.9
vertex -564 425 86.3
vertex -514 425 54.9
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -514 475 63.9
vertex -514 425 54.9
vertex -464 475 47.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -464 475 47.1
vertex -514 425 54.9
vertex -464 425 48.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -464 475 47.1
vertex -464 425 48.2
vertex -414 475 38.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 475 38.1
vertex -464 425 48.2
vertex -414 425 39.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 475 38.1
vertex -414 425 39.1
vertex -364 475 29.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -364 475 29.3
vertex -414 425 39.1
vertex -364 425 32.4
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex -364 475 29.3
vertex -364 425 32.4
vertex -314 475 48.8
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -314 475 48.8
vertex -364 425 32.4
vertex -314 425 28.3
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex -314 475 48.8
vertex -314 425 28.3
vertex -264 475 48.5
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -264 475 48.5
vertex -314 425 28.3
vertex -264 425 36.8
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -264 475 48.5
vertex -264 425 36.8
vertex -214 475 52.2
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -214 475 52.2
vertex -264 425 36.8
vertex -214 425 51.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -214 475 52.2
vertex -214 425 51.1
vertex -164 475 52.7
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -164 475 52.7
vertex -214 425 51.1
vertex -164 425 42.3
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -164 475 52.7
vertex -164 425 42.3
vertex -114 475 38.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -114 475 38.8
vertex -164 425 42.3
vertex -114 425 39.4
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -114 475 38.8
vertex -114 425 39.4
vertex -64 475 49.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -64 475 49.1
vertex -114 425 39.4
vertex -64 425 36.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -64 475 49.1
vertex -64 425 36.9
vertex -14 475 46.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -14 475 46.9
vertex -64 425 36.9
vertex -14 425 34.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -14 475 46.9
vertex -14 425 34.4
vertex 36 475 45.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 36 475 45.7
vertex -14 425 34.4
vertex 36 425 40.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 36 475 45.7
vertex 36 425 40.9
vertex 86 475 42.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 475 42.7
vertex 36 425 40.9
vertex 86 425 42.9
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 86 475 42.7
vertex 86 425 42.9
vertex 136 475 65.4
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 136 475 65.4
vertex 86 425 42.9
vertex 136 425 48.4
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 136 475 65.4
vertex 136 425 48.4
vertex 186 475 71.5
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 186 475 71.5
vertex 136 425 48.4
vertex 186 425 54.3
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 186 475 71.5
vertex 186 425 54.3
vertex 236 475 77.3
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 236 475 77.3
vertex 186 425 54.3
vertex 236 425 72.2
endloop
endfacet
facet normal -0.5 -0.1 0.9
outer loop
vertex 236 475 77.3
vertex 236 425 72.2
vertex 286 475 104.9
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex 286 475 104.9
vertex 236 425 72.2
vertex 286 425 77.1
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 286 475 104.9
vertex 286 425 77.1
vertex 336 475 137.3
endloop
endfacet
facet normal -0.4 -0.6 0.8
outer loop
vertex 336 475 137.3
vertex 286 425 77.1
vertex 336 425 100.5
endloop
endfacet
facet normal -0.3 -0.6 0.8
outer loop
vertex 336 475 137.3
vertex 336 425 100.5
vertex 386 475 157.8
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 386 475 157.8
vertex 336 425 100.5
vertex 386 425 113.3
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 386 475 157.8
vertex 386 425 113.3
vertex 436 475 180.5
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 436 475 180.5
vertex 386 425 113.3
vertex 436 425 139.4
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 436 475 180.5
vertex 436 425 139.4
vertex 486 475 214.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 486 475 214.4
vertex 436 425 139.4
vertex 486 425 164.7
endloop
endfacet
facet normal 0.1 -0.7 0.7
outer loop
vertex 486 475 214.4
vertex 486 425 164.7
vertex 536 475 210.8
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 536 475 210.8
vertex 486 425 164.7
vertex 536 425 176.6
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 536 475 210.8
vertex 536 425 176.6
vertex 586 475 223.3
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 586 475 223.3
vertex 536 425 176.6
vertex 586 425 198.3
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 586 475 223.3
vertex 586 425 198.3
vertex 636 475 276.7
endloop
endfacet
facet normal 0 -0.8 0.5
outer loop
vertex 636 475 276.7
vertex 586 425 198.3
vertex 636 425 198.2
endloop
endfacet
facet normal -0.1 -0.8 0.5
outer loop
vertex 636 475 276.7
vertex 636 425 198.2
vertex 686 475 285.1
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 686 475 285.1
vertex 636 425 198.2
vertex 686 425 211.6
endloop
endfacet
facet normal 0.2 -0.8 0.6
outer loop
vertex 686 475 285.1
vertex 686 425 211.6
vertex 736 475 268.1
endloop
endfacet
facet normal -0.2 -0.6 0.7
outer loop
vertex 736 475 268.1
vertex 686 425 211.6
vertex 736 425 224.5
endloop
endfacet
facet normal 0.2 -0.6 0.7
outer loop
vertex 736 475 268.1
vertex 736 425 224.5
vertex 786 475 254.2
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 786 475 254.2
vertex 736 425 224.5
vertex 786 425 245.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -714 425 89.4
vertex -714 375 88.7
vertex -664 425 92.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -664 425 92.1
vertex -714 375 88.7
vertex -664 375 88
endloop
endfacet
facet normal -0.5 -0.1 0.9
outer loop
vertex -664 425 92.1
vertex -664 375 88
vertex -614 425 117.8
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex -614 425 117.8
vertex -664 375 88
vertex -614 375 89.1
endloop
endfacet
facet normal 0.5 -0.4 0.8
outer loop
vertex -614 425 117.8
vertex -614 375 89.1
vertex -564 425 86.3
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex -564 425 86.3
vertex -614 375 89.1
vertex -564 375 102.8
endloop
endfacet
facet normal 0.5 0.3 0.8
outer loop
vertex -564 425 86.3
vertex -564 375 102.8
vertex -514 425 54.9
endloop
endfacet
facet normal 0.6 0.1 0.8
outer loop
vertex -514 425 54.9
vertex -564 375 102.8
vertex -514 375 59.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -514 425 54.9
vertex -514 375 59.9
vertex -464 425 48.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -464 425 48.2
vertex -514 375 59.9
vertex -464 375 54.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -464 425 48.2
vertex -464 375 54.1
vertex -414 425 39.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -414 425 39.1
vertex -464 375 54.1
vertex -414 375 38.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -414 425 39.1
vertex -414 375 38.8
vertex -364 425 32.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 425 32.4
vertex -414 375 38.8
vertex -364 375 33.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 425 32.4
vertex -364 375 33.3
vertex -314 425 28.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -314 425 28.3
vertex -364 375 33.3
vertex -314 375 28.6
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -314 425 28.3
vertex -314 375 28.6
vertex -264 425 36.8
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -264 425 36.8
vertex -314 375 28.6
vertex -264 375 39.6
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex -264 425 36.8
vertex -264 375 39.6
vertex -214 425 51.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -214 425 51.1
vertex -264 375 39.6
vertex -214 375 39.6
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -214 425 51.1
vertex -214 375 39.6
vertex -164 425 42.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -164 425 42.3
vertex -214 375 39.6
vertex -164 375 32
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -164 425 42.3
vertex -164 375 32
vertex -114 425 39.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -114 425 39.4
vertex -164 375 32
vertex -114 375 32.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -114 425 39.4
vertex -114 375 32.2
vertex -64 425 36.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -64 425 36.9
vertex -114 375 32.2
vertex -64 375 29.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -64 425 36.9
vertex -64 375 29.2
vertex -14 425 34.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -14 425 34.4
vertex -64 375 29.2
vertex -14 375 29.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -14 425 34.4
vertex -14 375 29.4
vertex 36 425 40.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 36 425 40.9
vertex -14 375 29.4
vertex 36 375 33.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 36 425 40.9
vertex 36 375 33.7
vertex 86 425 42.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 86 425 42.9
vertex 36 375 33.7
vertex 86 375 39.5
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 86 425 42.9
vertex 86 375 39.5
vertex 136 425 48.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 136 425 48.4
vertex 86 375 39.5
vertex 136 375 37.3
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 136 425 48.4
vertex 136 375 37.3
vertex 186 425 54.3
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 186 425 54.3
vertex 136 375 37.3
vertex 186 375 48.5
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 186 425 54.3
vertex 186 375 48.5
vertex 236 425 72.2
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 236 425 72.2
vertex 186 375 48.5
vertex 236 375 63.1
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 236 425 72.2
vertex 236 375 63.1
vertex 286 425 77.1
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 286 425 77.1
vertex 236 375 63.1
vertex 286 375 66.1
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 286 425 77.1
vertex 286 375 66.1
vertex 336 425 100.5
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 336 425 100.5
vertex 286 375 66.1
vertex 336 375 77.7
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 336 425 100.5
vertex 336 375 77.7
vertex 386 425 113.3
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 386 425 113.3
vertex 336 375 77.7
vertex 386 375 98
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 386 425 113.3
vertex 386 375 98
vertex 436 425 139.4
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 436 425 139.4
vertex 386 375 98
vertex 436 375 117
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 436 425 139.4
vertex 436 375 117
vertex 486 425 164.7
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 486 425 164.7
vertex 436 375 117
vertex 486 375 130.9
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 486 425 164.7
vertex 486 375 130.9
vertex 536 425 176.6
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 536 425 176.6
vertex 486 375 130.9
vertex 536 375 143.8
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 536 425 176.6
vertex 536 375 143.8
vertex 586 425 198.3
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 586 425 198.3
vertex 536 375 143.8
vertex 586 375 159.4
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex 586 425 198.3
vertex 586 375 159.4
vertex 636 425 198.2
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 636 425 198.2
vertex 586 375 159.4
vertex 636 375 182.4
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 636 425 198.2
vertex 636 375 182.4
vertex 686 425 211.6
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 686 425 211.6
vertex 636 375 182.4
vertex 686 375 202.5
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 686 425 211.6
vertex 686 375 202.5
vertex 736 425 224.5
endloop
endfacet
facet normal -0.5 0.1 0.9
outer loop
vertex 736 425 224.5
vertex 686 375 202.5
vertex 736 375 231.3
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 736 425 224.5
vertex 736 375 231.3
vertex 786 425 245.3
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 786 425 245.3
vertex 736 375 231.3
vertex 786 375 229.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -714 375 88.7
vertex -714 325 92.9
vertex -664 375 88
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -664 375 88
vertex -714 325 92.9
vertex -664 325 85.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -664 375 88
vertex -664 325 85.8
vertex -614 375 89.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -614 375 89.1
vertex -664 325 85.8
vertex -614 325 80.3
endloop
endfacet
facet normal -0.3 -0.2 1
outer loop
vertex -614 375 89.1
vertex -614 325 80.3
vertex -564 375 102.8
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex -564 375 102.8
vertex -614 325 80.3
vertex -564 325 85.3
endloop
endfacet
facet normal 0.6 -0.3 0.7
outer loop
vertex -564 375 102.8
vertex -564 325 85.3
vertex -514 375 59.9
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -514 375 59.9
vertex -564 325 85.3
vertex -514 325 78.2
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -514 375 59.9
vertex -514 325 78.2
vertex -464 375 54.1
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -464 375 54.1
vertex -514 325 78.2
vertex -464 325 58.9
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -464 375 54.1
vertex -464 325 58.9
vertex -414 375 38.8
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -414 375 38.8
vertex -464 325 58.9
vertex -414 325 42.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -414 375 38.8
vertex -414 325 42.3
vertex -364 375 33.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -364 375 33.3
vertex -414 325 42.3
vertex -364 325 40.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -364 375 33.3
vertex -364 325 40.9
vertex -314 375 28.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -314 375 28.6
vertex -364 325 40.9
vertex -314 325 28.3
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -314 375 28.6
vertex -314 325 28.3
vertex -264 375 39.6
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -264 375 39.6
vertex -314 325 28.3
vertex -264 325 26
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -264 375 39.6
vertex -264 325 26
vertex -214 375 39.6
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -214 375 39.6
vertex -264 325 26
vertex -214 325 31.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -214 375 39.6
vertex -214 325 31.9
vertex -164 375 32
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -164 375 32
vertex -214 325 31.9
vertex -164 325 35.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -164 375 32
vertex -164 325 35.4
vertex -114 375 32.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -114 375 32.2
vertex -164 325 35.4
vertex -114 325 36.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -114 375 32.2
vertex -114 325 36.3
vertex -64 375 29.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -64 375 29.2
vertex -114 325 36.3
vertex -64 325 32.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -64 375 29.2
vertex -64 325 32.1
vertex -14 375 29.4
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -14 375 29.4
vertex -64 325 32.1
vertex -14 325 34.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -14 375 29.4
vertex -14 325 34.9
vertex 36 375 33.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 36 375 33.7
vertex -14 325 34.9
vertex 36 325 32.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 36 375 33.7
vertex 36 325 32.1
vertex 86 375 39.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 86 375 39.5
vertex 36 325 32.1
vertex 86 325 30.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 86 375 39.5
vertex 86 325 30.5
vertex 136 375 37.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 136 375 37.3
vertex 86 325 30.5
vertex 136 325 35.4
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 136 375 37.3
vertex 136 325 35.4
vertex 186 375 48.5
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex 186 375 48.5
vertex 136 325 35.4
vertex 186 325 30.8
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 186 375 48.5
vertex 186 325 30.8
vertex 236 375 63.1
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 236 375 63.1
vertex 186 325 30.8
vertex 236 325 45.5
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 236 375 63.1
vertex 236 325 45.5
vertex 286 375 66.1
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 286 375 66.1
vertex 236 325 45.5
vertex 286 325 45.5
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 286 375 66.1
vertex 286 325 45.5
vertex 336 375 77.7
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex 336 375 77.7
vertex 286 325 45.5
vertex 336 325 48.8
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 336 375 77.7
vertex 336 325 48.8
vertex 386 375 98
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 386 375 98
vertex 336 325 48.8
vertex 386 325 70.6
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 386 375 98
vertex 386 325 70.6
vertex 436 375 117
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 436 375 117
vertex 386 325 70.6
vertex 436 325 82.9
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 436 375 117
vertex 436 325 82.9
vertex 486 375 130.9
endloop
endfacet
facet normal -0.3 -0.4 0.8
outer loop
vertex 486 375 130.9
vertex 436 325 82.9
vertex 486 325 103.9
endloop
endfacet
facet normal -0.2 -0.5 0.9
outer loop
vertex 486 375 130.9
vertex 486 325 103.9
vertex 536 375 143.8
endloop
endfacet
facet normal -0.5 -0.1 0.8
outer loop
vertex 536 375 143.8
vertex 486 325 103.9
vertex 536 325 135.2
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 536 375 143.8
vertex 536 325 135.2
vertex 586 375 159.4
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 586 375 159.4
vertex 536 325 135.2
vertex 586 325 158.3
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 586 375 159.4
vertex 586 325 158.3
vertex 636 375 182.4
endloop
endfacet
facet normal 0.1 -0.5 0.8
outer loop
vertex 636 375 182.4
vertex 586 325 158.3
vertex 636 325 150.7
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 636 375 182.4
vertex 636 325 150.7
vertex 686 375 202.5
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 686 375 202.5
vertex 636 325 150.7
vertex 686 325 159.7
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 686 375 202.5
vertex 686 325 159.7
vertex 736 375 231.3
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 736 375 231.3
vertex 686 325 159.7
vertex 736 325 168.5
endloop
endfacet
facet normal 0 -0.8 0.6
outer loop
vertex 736 375 231.3
vertex 736 325 168.5
vertex 786 375 229.9
endloop
endfacet
facet normal 0 -0.8 0.6
outer loop
vertex 786 375 229.9
vertex 736 325 168.5
vertex 786 325 166.7
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -714 325 92.9
vertex -714 275 102
vertex -664 325 85.8
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -664 325 85.8
vertex -714 275 102
vertex -664 275 98
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -664 325 85.8
vertex -664 275 98
vertex -614 325 80.3
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -614 325 80.3
vertex -664 275 98
vertex -614 275 72.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -614 325 80.3
vertex -614 275 72.8
vertex -564 325 85.3
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -564 325 85.3
vertex -614 275 72.8
vertex -564 275 67
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -564 325 85.3
vertex -564 275 67
vertex -514 325 78.2
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -514 325 78.2
vertex -564 275 67
vertex -514 275 54.3
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex -514 325 78.2
vertex -514 275 54.3
vertex -464 325 58.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -464 325 58.9
vertex -514 275 54.3
vertex -464 275 55
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -464 325 58.9
vertex -464 275 55
vertex -414 325 42.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -414 325 42.3
vertex -464 275 55
vertex -414 275 47.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -414 325 42.3
vertex -414 275 47.6
vertex -364 325 40.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -364 325 40.9
vertex -414 275 47.6
vertex -364 275 45.7
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -364 325 40.9
vertex -364 275 45.7
vertex -314 325 28.3
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -314 325 28.3
vertex -364 275 45.7
vertex -314 275 26.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -314 325 28.3
vertex -314 275 26.4
vertex -264 325 26
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -264 325 26
vertex -314 275 26.4
vertex -264 275 19
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -264 325 26
vertex -264 275 19
vertex -214 325 31.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -214 325 31.9
vertex -264 275 19
vertex -214 275 20.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -214 325 31.9
vertex -214 275 20.9
vertex -164 325 35.4
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -164 325 35.4
vertex -214 275 20.9
vertex -164 275 31.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -164 325 35.4
vertex -164 275 31.7
vertex -114 325 36.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -114 325 36.3
vertex -164 275 31.7
vertex -114 275 32.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -114 325 36.3
vertex -114 275 32.3
vertex -64 325 32.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -64 325 32.1
vertex -114 275 32.3
vertex -64 275 39.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -64 325 32.1
vertex -64 275 39.1
vertex -14 325 34.9
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -14 325 34.9
vertex -64 275 39.1
vertex -14 275 43.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -14 325 34.9
vertex -14 275 43.9
vertex 36 325 32.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 36 325 32.1
vertex -14 275 43.9
vertex 36 275 37.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 325 32.1
vertex 36 275 37.2
vertex 86 325 30.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 325 30.5
vertex 36 275 37.2
vertex 86 275 34.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 86 325 30.5
vertex 86 275 34.8
vertex 136 325 35.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 325 35.4
vertex 86 275 34.8
vertex 136 275 33.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 136 325 35.4
vertex 136 275 33.3
vertex 186 325 30.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 186 325 30.8
vertex 136 275 33.3
vertex 186 275 30.5
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 186 325 30.8
vertex 186 275 30.5
vertex 236 325 45.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 236 325 45.5
vertex 186 275 30.5
vertex 236 275 30.3
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 236 325 45.5
vertex 236 275 30.3
vertex 286 325 45.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 286 325 45.5
vertex 236 275 30.3
vertex 286 275 31.6
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex 286 325 45.5
vertex 286 275 31.6
vertex 336 325 48.8
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 336 325 48.8
vertex 286 275 31.6
vertex 336 275 43.1
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 336 325 48.8
vertex 336 275 43.1
vertex 386 325 70.6
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 386 325 70.6
vertex 336 275 43.1
vertex 386 275 49.3
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 386 325 70.6
vertex 386 275 49.3
vertex 436 325 82.9
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 436 325 82.9
vertex 386 275 49.3
vertex 436 275 73.4
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 436 325 82.9
vertex 436 275 73.4
vertex 486 325 103.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 486 325 103.9
vertex 436 275 73.4
vertex 486 275 90
endloop
endfacet
facet normal -0.5 -0.2 0.8
outer loop
vertex 486 325 103.9
vertex 486 275 90
vertex 536 325 135.2
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 536 325 135.2
vertex 486 275 90
vertex 536 275 103.5
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 536 325 135.2
vertex 536 275 103.5
vertex 586 325 158.3
endloop
endfacet
facet normal 0 -0.8 0.7
outer loop
vertex 586 325 158.3
vertex 536 275 103.5
vertex 586 275 101
endloop
endfacet
facet normal 0.1 -0.7 0.7
outer loop
vertex 586 325 158.3
vertex 586 275 101
vertex 636 325 150.7
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 636 325 150.7
vertex 586 275 101
vertex 636 275 110
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 636 325 150.7
vertex 636 275 110
vertex 686 325 159.7
endloop
endfacet
facet normal 0.1 -0.8 0.6
outer loop
vertex 686 325 159.7
vertex 636 275 110
vertex 686 275 101.3
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 686 325 159.7
vertex 686 275 101.3
vertex 736 325 168.5
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 736 325 168.5
vertex 686 275 101.3
vertex 736 275 106.7
endloop
endfacet
facet normal 0 -0.8 0.6
outer loop
vertex 736 325 168.5
vertex 736 275 106.7
vertex 786 325 166.7
endloop
endfacet
facet normal 0.1 -0.8 0.6
outer loop
vertex 786 325 166.7
vertex 736 275 106.7
vertex 786 275 95.1
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -714 275 102
vertex -714 225 85.8
vertex -664 275 98
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -664 275 98
vertex -714 225 85.8
vertex -664 225 82.9
endloop
endfacet
facet normal 0.4 -0.3 0.9
outer loop
vertex -664 275 98
vertex -664 225 82.9
vertex -614 275 72.8
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -614 275 72.8
vertex -664 225 82.9
vertex -614 225 67.7
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -614 275 72.8
vertex -614 225 67.7
vertex -564 275 67
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -564 275 67
vertex -614 225 67.7
vertex -564 225 54
endloop
endfacet
facet normal 0.2 -0.2 0.9
outer loop
vertex -564 275 67
vertex -564 225 54
vertex -514 275 54.3
endloop
endfacet
facet normal 0.2 -0.2 0.9
outer loop
vertex -514 275 54.3
vertex -564 225 54
vertex -514 225 42
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -514 275 54.3
vertex -514 225 42
vertex -464 275 55
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -464 275 55
vertex -514 225 42
vertex -464 225 42.4
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -464 275 55
vertex -464 225 42.4
vertex -414 275 47.6
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -414 275 47.6
vertex -464 225 42.4
vertex -414 225 34.7
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -414 275 47.6
vertex -414 225 34.7
vertex -364 275 45.7
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -364 275 45.7
vertex -414 225 34.7
vertex -364 225 23.6
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex -364 275 45.7
vertex -364 225 23.6
vertex -314 275 26.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -314 275 26.4
vertex -364 225 23.6
vertex -314 225 28
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -314 275 26.4
vertex -314 225 28
vertex -264 275 19
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -264 275 19
vertex -314 225 28
vertex -264 225 35.6
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex -264 275 19
vertex -264 225 35.6
vertex -214 275 20.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -214 275 20.9
vertex -264 225 35.6
vertex -214 225 22.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -214 275 20.9
vertex -214 225 22.9
vertex -164 275 31.7
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -164 275 31.7
vertex -214 225 22.9
vertex -164 225 32.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -164 275 31.7
vertex -164 225 32.7
vertex -114 275 32.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -114 275 32.3
vertex -164 225 32.7
vertex -114 225 42.6
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -114 275 32.3
vertex -114 225 42.6
vertex -64 275 39.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -64 275 39.1
vertex -114 225 42.6
vertex -64 225 42.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -64 275 39.1
vertex -64 225 42.3
vertex -14 275 43.9
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -14 275 43.9
vertex -64 225 42.3
vertex -14 225 45.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -14 275 43.9
vertex -14 225 45.4
vertex 36 275 37.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 36 275 37.2
vertex -14 225 45.4
vertex 36 225 40.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 275 37.2
vertex 36 225 40.5
vertex 86 275 34.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 275 34.8
vertex 36 225 40.5
vertex 86 225 39.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 275 34.8
vertex 86 225 39.5
vertex 136 275 33.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 136 275 33.3
vertex 86 225 39.5
vertex 136 225 37.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 136 275 33.3
vertex 136 225 37.4
vertex 186 275 30.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 186 275 30.5
vertex 136 225 37.4
vertex 186 225 30.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 186 275 30.5
vertex 186 225 30.7
vertex 236 275 30.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 236 275 30.3
vertex 186 225 30.7
vertex 236 225 37.9
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 236 275 30.3
vertex 236 225 37.9
vertex 286 275 31.6
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex 286 275 31.6
vertex 236 225 37.9
vertex 286 225 24.1
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 286 275 31.6
vertex 286 225 24.1
vertex 336 275 43.1
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 336 275 43.1
vertex 286 225 24.1
vertex 336 225 35.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 336 275 43.1
vertex 336 225 35.9
vertex 386 275 49.3
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 386 275 49.3
vertex 336 225 35.9
vertex 386 225 41.3
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 386 275 49.3
vertex 386 225 41.3
vertex 436 275 73.4
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 436 275 73.4
vertex 386 225 41.3
vertex 436 225 49.9
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 436 275 73.4
vertex 436 225 49.9
vertex 486 275 90
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 486 275 90
vertex 436 225 49.9
vertex 486 225 74.3
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 486 275 90
vertex 486 225 74.3
vertex 536 275 103.5
endloop
endfacet
facet normal 0.2 -0.6 0.8
outer loop
vertex 536 275 103.5
vertex 486 225 74.3
vertex 536 225 62.1
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex 536 275 103.5
vertex 536 225 62.1
vertex 586 275 101
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex 586 275 101
vertex 536 225 62.1
vertex 586 225 62
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 586 275 101
vertex 586 225 62
vertex 636 275 110
endloop
endfacet
facet normal 0 -0.7 0.7
outer loop
vertex 636 275 110
vertex 586 225 62
vertex 636 225 62.6
endloop
endfacet
facet normal 0.1 -0.7 0.7
outer loop
vertex 636 275 110
vertex 636 225 62.6
vertex 686 275 101.3
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex 686 275 101.3
vertex 636 225 62.6
vertex 686 225 58.7
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 686 275 101.3
vertex 686 225 58.7
vertex 736 275 106.7
endloop
endfacet
facet normal 0 -0.7 0.7
outer loop
vertex 736 275 106.7
vertex 686 225 58.7
vertex 736 225 61.2
endloop
endfacet
facet normal 0.2 -0.7 0.7
outer loop
vertex 736 275 106.7
vertex 736 225 61.2
vertex 786 275 95.1
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 786 275 95.1
vertex 736 225 61.2
vertex 786 225 74.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -714 225 85.8
vertex -714 175 86.3
vertex -664 225 82.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -664 225 82.9
vertex -714 175 86.3
vertex -664 175 79.2
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -664 225 82.9
vertex -664 175 79.2
vertex -614 225 67.7
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -614 225 67.7
vertex -664 175 79.2
vertex -614 175 64.3
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -614 225 67.7
vertex -614 175 64.3
vertex -564 225 54
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -564 225 54
vertex -614 175 64.3
vertex -564 175 47.5
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -564 225 54
vertex -564 175 47.5
vertex -514 225 42
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -514 225 42
vertex -564 175 47.5
vertex -514 175 40.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -514 225 42
vertex -514 175 40.1
vertex -464 225 42.4
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -464 225 42.4
vertex -514 175 40.1
vertex -464 175 31.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -464 225 42.4
vertex -464 175 31.1
vertex -414 225 34.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -414 225 34.7
vertex -464 175 31.1
vertex -414 175 29.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -414 225 34.7
vertex -414 175 29.4
vertex -364 225 23.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 225 23.6
vertex -414 175 29.4
vertex -364 175 24.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -364 225 23.6
vertex -364 175 24.1
vertex -314 225 28
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -314 225 28
vertex -364 175 24.1
vertex -314 175 21
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -314 225 28
vertex -314 175 21
vertex -264 225 35.6
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -264 225 35.6
vertex -314 175 21
vertex -264 175 35.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -264 225 35.6
vertex -264 175 35.5
vertex -214 225 22.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -214 225 22.9
vertex -264 175 35.5
vertex -214 175 31.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -214 225 22.9
vertex -214 175 31.3
vertex -164 225 32.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -164 225 32.7
vertex -214 175 31.3
vertex -164 175 35.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -164 225 32.7
vertex -164 175 35.7
vertex -114 225 42.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -114 225 42.6
vertex -164 175 35.7
vertex -114 175 40.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -114 225 42.6
vertex -114 175 40.5
vertex -64 225 42.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -64 225 42.3
vertex -114 175 40.5
vertex -64 175 37.1
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -64 225 42.3
vertex -64 175 37.1
vertex -14 225 45.4
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex -14 225 45.4
vertex -64 175 37.1
vertex -14 175 21.3
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -14 225 45.4
vertex -14 175 21.3
vertex 36 225 40.5
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 36 225 40.5
vertex -14 175 21.3
vertex 36 175 18.5
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 36 225 40.5
vertex 36 175 18.5
vertex 86 225 39.5
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 86 225 39.5
vertex 36 175 18.5
vertex 86 175 20.1
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 86 225 39.5
vertex 86 175 20.1
vertex 136 225 37.4
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 136 225 37.4
vertex 86 175 20.1
vertex 136 175 31.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 136 225 37.4
vertex 136 175 31.1
vertex 186 225 30.7
endloop
endfacet
facet normal -0.2 0.2 0.9
outer loop
vertex 186 225 30.7
vertex 136 175 31.1
vertex 186 175 43.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 186 225 30.7
vertex 186 175 43.4
vertex 236 225 37.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 236 225 37.9
vertex 186 175 43.4
vertex 236 175 43.2
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex 236 225 37.9
vertex 236 175 43.2
vertex 286 225 24.1
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex 286 225 24.1
vertex 236 175 43.2
vertex 286 175 32.1
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 286 225 24.1
vertex 286 175 32.1
vertex 336 225 35.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 336 225 35.9
vertex 286 175 32.1
vertex 336 175 33.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 336 225 35.9
vertex 336 175 33.3
vertex 386 225 41.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 386 225 41.3
vertex 336 175 33.3
vertex 386 175 40.3
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 386 225 41.3
vertex 386 175 40.3
vertex 436 225 49.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 436 225 49.9
vertex 386 175 40.3
vertex 436 175 42
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 436 225 49.9
vertex 436 175 42
vertex 486 225 74.3
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 486 225 74.3
vertex 436 175 42
vertex 486 175 66
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 486 225 74.3
vertex 486 175 66
vertex 536 225 62.1
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex 536 225 62.1
vertex 486 175 66
vertex 536 175 47.6
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 536 225 62.1
vertex 536 175 47.6
vertex 586 225 62
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 586 225 62
vertex 536 175 47.6
vertex 586 175 46
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 586 225 62
vertex 586 175 46
vertex 636 225 62.6
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 636 225 62.6
vertex 586 175 46
vertex 636 175 42.4
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 636 225 62.6
vertex 636 175 42.4
vertex 686 225 58.7
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 686 225 58.7
vertex 636 175 42.4
vertex 686 175 50.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 686 225 58.7
vertex 686 175 50.4
vertex 736 225 61.2
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 736 225 61.2
vertex 686 175 50.4
vertex 736 175 71.2
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 736 225 61.2
vertex 736 175 71.2
vertex 786 225 74.1
endloop
endfacet
facet normal -0.4 0.4 0.8
outer loop
vertex 786 225 74.1
vertex 736 175 71.2
vertex 786 175 95.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -714 175 86.3
vertex -714 125 90.1
vertex -664 175 79.2
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -664 175 79.2
vertex -714 125 90.1
vertex -664 125 75.9
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -664 175 79.2
vertex -664 125 75.9
vertex -614 175 64.3
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -614 175 64.3
vertex -664 125 75.9
vertex -614 125 60.2
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -614 175 64.3
vertex -614 125 60.2
vertex -564 175 47.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -564 175 47.5
vertex -614 125 60.2
vertex -564 125 51.5
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -564 175 47.5
vertex -564 125 51.5
vertex -514 175 40.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -514 175 40.1
vertex -564 125 51.5
vertex -514 125 47.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -514 175 40.1
vertex -514 125 47.1
vertex -464 175 31.1
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -464 175 31.1
vertex -514 125 47.1
vertex -464 125 40.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -464 175 31.1
vertex -464 125 40.3
vertex -414 175 29.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 175 29.4
vertex -464 125 40.3
vertex -414 125 31.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -414 175 29.4
vertex -414 125 31.1
vertex -364 175 24.1
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -364 175 24.1
vertex -414 125 31.1
vertex -364 125 32.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -364 175 24.1
vertex -364 125 32.6
vertex -314 175 21
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -314 175 21
vertex -364 125 32.6
vertex -314 125 28.1
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex -314 175 21
vertex -314 125 28.1
vertex -264 175 35.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -264 175 35.5
vertex -314 125 28.1
vertex -264 125 33.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -264 175 35.5
vertex -264 125 33.2
vertex -214 175 31.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -214 175 31.3
vertex -264 125 33.2
vertex -214 125 36.2
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -214 175 31.3
vertex -214 125 36.2
vertex -164 175 35.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -164 175 35.7
vertex -214 125 36.2
vertex -164 125 38.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -164 175 35.7
vertex -164 125 38.9
vertex -114 175 40.5
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -114 175 40.5
vertex -164 125 38.9
vertex -114 125 15.1
endloop
endfacet
facet normal 0.1 -0.5 0.9
outer loop
vertex -114 175 40.5
vertex -114 125 15.1
vertex -64 175 37.1
endloop
endfacet
facet normal 0.2 -0.5 0.8
outer loop
vertex -64 175 37.1
vertex -114 125 15.1
vertex -64 125 4.5
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -64 175 37.1
vertex -64 125 4.5
vertex -14 175 21.3
endloop
endfacet
facet normal 0 -0.3 0.9
outer loop
vertex -14 175 21.3
vertex -64 125 4.5
vertex -14 125 3.3
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -14 175 21.3
vertex -14 125 3.3
vertex 36 175 18.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 36 175 18.5
vertex -14 125 3.3
vertex 36 125 4.1
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 36 175 18.5
vertex 36 125 4.1
vertex 86 175 20.1
endloop
endfacet
facet normal 0 -0.3 0.9
outer loop
vertex 86 175 20.1
vertex 36 125 4.1
vertex 86 125 2.7
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 86 175 20.1
vertex 86 125 2.7
vertex 136 175 31.1
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex 136 175 31.1
vertex 86 125 2.7
vertex 136 125 4.8
endloop
endfacet
facet normal -0.2 -0.5 0.9
outer loop
vertex 136 175 31.1
vertex 136 125 4.8
vertex 186 175 43.4
endloop
endfacet
facet normal -0.6 -0.1 0.8
outer loop
vertex 186 175 43.4
vertex 136 125 4.8
vertex 186 125 39.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 186 175 43.4
vertex 186 125 39.1
vertex 236 175 43.2
endloop
endfacet
facet normal -0.6 0.5 0.6
outer loop
vertex 236 175 43.2
vertex 186 125 39.1
vertex 236 125 83.9
endloop
endfacet
facet normal 0.2 0.6 0.8
outer loop
vertex 236 175 43.2
vertex 236 125 83.9
vertex 286 175 32.1
endloop
endfacet
facet normal 0.6 0.2 0.8
outer loop
vertex 286 175 32.1
vertex 236 125 83.9
vertex 286 125 46.8
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 286 175 32.1
vertex 286 125 46.8
vertex 336 175 33.3
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 336 175 33.3
vertex 286 125 46.8
vertex 336 125 36.2
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 336 175 33.3
vertex 336 125 36.2
vertex 386 175 40.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 175 40.3
vertex 336 125 36.2
vertex 386 125 38.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 175 40.3
vertex 386 125 38.3
vertex 436 175 42
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 436 175 42
vertex 386 125 38.3
vertex 436 125 35.1
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 436 175 42
vertex 436 125 35.1
vertex 486 175 66
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex 486 175 66
vertex 436 125 35.1
vertex 486 125 37
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex 486 175 66
vertex 486 125 37
vertex 536 175 47.6
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 536 175 47.6
vertex 486 125 37
vertex 536 125 42.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 536 175 47.6
vertex 536 125 42.1
vertex 586 175 46
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex 586 175 46
vertex 536 125 42.1
vertex 586 125 31.9
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex 586 175 46
vertex 586 125 31.9
vertex 636 175 42.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 636 175 42.4
vertex 586 125 31.9
vertex 636 125 32.1
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 636 175 42.4
vertex 636 125 32.1
vertex 686 175 50.4
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 686 175 50.4
vertex 636 125 32.1
vertex 686 125 48
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 686 175 50.4
vertex 686 125 48
vertex 736 175 71.2
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 736 175 71.2
vertex 686 125 48
vertex 736 125 53.1
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 736 175 71.2
vertex 736 125 53.1
vertex 786 175 95.3
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 786 175 95.3
vertex 736 125 53.1
vertex 786 125 59
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -714 125 90.1
vertex -714 75 76.8
vertex -664 125 75.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -664 125 75.9
vertex -714 75 76.8
vertex -664 75 78.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -664 125 75.9
vertex -664 75 78.1
vertex -614 125 60.2
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -614 125 60.2
vertex -664 75 78.1
vertex -614 75 63.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -614 125 60.2
vertex -614 75 63.5
vertex -564 125 51.5
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -564 125 51.5
vertex -614 75 63.5
vertex -564 75 62.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -564 125 51.5
vertex -564 75 62.2
vertex -514 125 47.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -514 125 47.1
vertex -564 75 62.2
vertex -514 75 49.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -514 125 47.1
vertex -514 75 49.4
vertex -464 125 40.3
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -464 125 40.3
vertex -514 75 49.4
vertex -464 75 38.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -464 125 40.3
vertex -464 75 38.5
vertex -414 125 31.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 125 31.1
vertex -464 75 38.5
vertex -414 75 29.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -414 125 31.1
vertex -414 75 29.6
vertex -364 125 32.6
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -364 125 32.6
vertex -414 75 29.6
vertex -364 75 22.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -364 125 32.6
vertex -364 75 22.1
vertex -314 125 28.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -314 125 28.1
vertex -364 75 22.1
vertex -314 75 23.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -314 125 28.1
vertex -314 75 23.3
vertex -264 125 33.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -264 125 33.2
vertex -314 75 23.3
vertex -264 75 30.1
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -264 125 33.2
vertex -264 75 30.1
vertex -214 125 36.2
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -214 125 36.2
vertex -264 75 30.1
vertex -214 75 39.2
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -214 125 36.2
vertex -214 75 39.2
vertex -164 125 38.9
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -164 125 38.9
vertex -214 75 39.2
vertex -164 75 24.3
endloop
endfacet
facet normal 0.4 -0.3 0.9
outer loop
vertex -164 125 38.9
vertex -164 75 24.3
vertex -114 125 15.1
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -114 125 15.1
vertex -164 75 24.3
vertex -114 75 3.6
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -114 125 15.1
vertex -114 75 3.6
vertex -64 125 4.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -64 125 4.5
vertex -114 75 3.6
vertex -64 75 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -64 125 4.5
vertex -64 75 -0.1
vertex -14 125 3.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -14 125 3.3
vertex -64 75 -0.1
vertex -14 75 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -14 125 3.3
vertex -14 75 -0.1
vertex 36 125 4.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 36 125 4.1
vertex -14 75 -0.1
vertex 36 75 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 36 125 4.1
vertex 36 75 -0.1
vertex 86 125 2.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 86 125 2.7
vertex 36 75 -0.1
vertex 86 75 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 86 125 2.7
vertex 86 75 -0.1
vertex 136 125 4.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 136 125 4.8
vertex 86 75 -0.1
vertex 136 75 -0.1
endloop
endfacet
facet normal -0.6 -0.1 0.8
outer loop
vertex 136 125 4.8
vertex 136 75 -0.1
vertex 186 125 39.1
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex 186 125 39.1
vertex 136 75 -0.1
vertex 186 75 2.8
endloop
endfacet
facet normal -0.6 -0.5 0.7
outer loop
vertex 186 125 39.1
vertex 186 75 2.8
vertex 236 125 83.9
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 236 125 83.9
vertex 186 75 2.8
vertex 236 75 38.6
endloop
endfacet
facet normal 0.5 -0.6 0.6
outer loop
vertex 236 125 83.9
vertex 236 75 38.6
vertex 286 125 46.8
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 286 125 46.8
vertex 236 75 38.6
vertex 286 75 46
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 286 125 46.8
vertex 286 75 46
vertex 336 125 36.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 336 125 36.2
vertex 286 75 46
vertex 336 75 35.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 336 125 36.2
vertex 336 75 35.7
vertex 386 125 38.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 125 38.3
vertex 336 75 35.7
vertex 386 75 37.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 386 125 38.3
vertex 386 75 37.9
vertex 436 125 35.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 436 125 35.1
vertex 386 75 37.9
vertex 436 75 30.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 436 125 35.1
vertex 436 75 30.5
vertex 486 125 37
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 486 125 37
vertex 436 75 30.5
vertex 486 75 28.2
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 486 125 37
vertex 486 75 28.2
vertex 536 125 42.1
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 536 125 42.1
vertex 486 75 28.2
vertex 536 75 34.2
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 536 125 42.1
vertex 536 75 34.2
vertex 586 125 31.9
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 586 125 31.9
vertex 536 75 34.2
vertex 586 75 24.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 586 125 31.9
vertex 586 75 24.8
vertex 636 125 32.1
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 636 125 32.1
vertex 586 75 24.8
vertex 636 75 39.3
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 636 125 32.1
vertex 636 75 39.3
vertex 686 125 48
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 686 125 48
vertex 636 75 39.3
vertex 686 75 55.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 686 125 48
vertex 686 75 55.6
vertex 736 125 53.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 736 125 53.1
vertex 686 75 55.6
vertex 736 75 56.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 736 125 53.1
vertex 736 75 56.5
vertex 786 125 59
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 786 125 59
vertex 736 75 56.5
vertex 786 75 56
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -714 75 76.8
vertex -714 25 100
vertex -664 75 78.1
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -664 75 78.1
vertex -714 25 100
vertex -664 25 76.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -664 75 78.1
vertex -664 25 76.1
vertex -614 75 63.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -614 75 63.5
vertex -664 25 76.1
vertex -614 25 65.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -614 75 63.5
vertex -614 25 65.9
vertex -564 75 62.2
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -564 75 62.2
vertex -614 25 65.9
vertex -564 25 55.2
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -564 75 62.2
vertex -564 25 55.2
vertex -514 75 49.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -514 75 49.4
vertex -564 25 55.2
vertex -514 25 42.5
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -514 75 49.4
vertex -514 25 42.5
vertex -464 75 38.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -464 75 38.5
vertex -514 25 42.5
vertex -464 25 38.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -464 75 38.5
vertex -464 25 38.7
vertex -414 75 29.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 75 29.6
vertex -464 25 38.7
vertex -414 25 30.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -414 75 29.6
vertex -414 25 30.1
vertex -364 75 22.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -364 75 22.1
vertex -414 25 30.1
vertex -364 25 20.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -364 75 22.1
vertex -364 25 20.9
vertex -314 75 23.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -314 75 23.3
vertex -364 25 20.9
vertex -314 25 33
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -314 75 23.3
vertex -314 25 33
vertex -264 75 30.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -264 75 30.1
vertex -314 25 33
vertex -264 25 29.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -264 75 30.1
vertex -264 25 29.9
vertex -214 75 39.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -214 75 39.2
vertex -264 25 29.9
vertex -214 25 35.3
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -214 75 39.2
vertex -214 25 35.3
vertex -164 75 24.3
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -164 75 24.3
vertex -214 25 35.3
vertex -164 25 13.6
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -164 75 24.3
vertex -164 25 13.6
vertex -114 75 3.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -114 75 3.6
vertex -164 25 13.6
vertex -114 25 3.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -114 75 3.6
vertex -114 25 3.9
vertex -64 75 -0.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -64 75 -0.1
vertex -114 25 3.9
vertex -64 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -64 75 -0.1
vertex -64 25 -0.1
vertex -14 75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 75 -0.1
vertex -64 25 -0.1
vertex -14 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 75 -0.1
vertex -14 25 -0.1
vertex 36 75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 75 -0.1
vertex -14 25 -0.1
vertex 36 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 75 -0.1
vertex 36 25 -0.1
vertex 86 75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 75 -0.1
vertex 36 25 -0.1
vertex 86 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 75 -0.1
vertex 86 25 -0.1
vertex 136 75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 75 -0.1
vertex 86 25 -0.1
vertex 136 25 -0.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 136 75 -0.1
vertex 136 25 -0.1
vertex 186 75 2.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 186 75 2.8
vertex 136 25 -0.1
vertex 186 25 1.6
endloop
endfacet
facet normal -0.6 0 0.8
outer loop
vertex 186 75 2.8
vertex 186 25 1.6
vertex 236 75 38.6
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 236 75 38.6
vertex 186 25 1.6
vertex 236 25 12.9
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex 236 75 38.6
vertex 236 25 12.9
vertex 286 75 46
endloop
endfacet
facet normal -0.5 0 0.8
outer loop
vertex 286 75 46
vertex 236 25 12.9
vertex 286 25 44.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 286 75 46
vertex 286 25 44.1
vertex 336 75 35.7
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 336 75 35.7
vertex 286 25 44.1
vertex 336 25 32.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 336 75 35.7
vertex 336 25 32.4
vertex 386 75 37.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 386 75 37.9
vertex 336 25 32.4
vertex 386 25 26.6
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 386 75 37.9
vertex 386 25 26.6
vertex 436 75 30.5
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 436 75 30.5
vertex 386 25 26.6
vertex 436 25 20
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 436 75 30.5
vertex 436 25 20
vertex 486 75 28.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 486 75 28.2
vertex 436 25 20
vertex 486 25 25.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 486 75 28.2
vertex 486 25 25.3
vertex 536 75 34.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 536 75 34.2
vertex 486 25 25.3
vertex 536 25 28.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 536 75 34.2
vertex 536 25 28.8
vertex 586 75 24.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 586 75 24.8
vertex 536 25 28.8
vertex 586 25 33.6
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 586 75 24.8
vertex 586 25 33.6
vertex 636 75 39.3
endloop
endfacet
facet normal -0.3 0.2 1
outer loop
vertex 636 75 39.3
vertex 586 25 33.6
vertex 636 25 47.4
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 636 75 39.3
vertex 636 25 47.4
vertex 686 75 55.6
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 686 75 55.6
vertex 636 25 47.4
vertex 686 25 44.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 686 75 55.6
vertex 686 25 44.5
vertex 736 75 56.5
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 736 75 56.5
vertex 686 25 44.5
vertex 736 25 56.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 736 75 56.5
vertex 736 25 56.5
vertex 786 75 56
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 786 75 56
vertex 736 25 56.5
vertex 786 25 51.8
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -714 25 100
vertex -714 -25 90.3
vertex -664 25 76.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -664 25 76.1
vertex -714 -25 90.3
vertex -664 -25 74.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -664 25 76.1
vertex -664 -25 74.5
vertex -614 25 65.9
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -614 25 65.9
vertex -664 -25 74.5
vertex -614 -25 61.1
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -614 25 65.9
vertex -614 -25 61.1
vertex -564 25 55.2
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -564 25 55.2
vertex -614 -25 61.1
vertex -564 -25 48.3
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -564 25 55.2
vertex -564 -25 48.3
vertex -514 25 42.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -514 25 42.5
vertex -564 -25 48.3
vertex -514 -25 47.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -514 25 42.5
vertex -514 -25 47.1
vertex -464 25 38.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -464 25 38.7
vertex -514 -25 47.1
vertex -464 -25 40.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -464 25 38.7
vertex -464 -25 40.1
vertex -414 25 30.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 25 30.1
vertex -464 -25 40.1
vertex -414 -25 30.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -414 25 30.1
vertex -414 -25 30.4
vertex -364 25 20.9
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -364 25 20.9
vertex -414 -25 30.4
vertex -364 -25 30.2
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -364 25 20.9
vertex -364 -25 30.2
vertex -314 25 33
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -314 25 33
vertex -364 -25 30.2
vertex -314 -25 34
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -314 25 33
vertex -314 -25 34
vertex -264 25 29.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -264 25 29.9
vertex -314 -25 34
vertex -264 -25 35.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -264 25 29.9
vertex -264 -25 35.6
vertex -214 25 35.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -214 25 35.3
vertex -264 -25 35.6
vertex -214 -25 39.6
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -214 25 35.3
vertex -214 -25 39.6
vertex -164 25 13.6
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -164 25 13.6
vertex -214 -25 39.6
vertex -164 -25 12.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -164 25 13.6
vertex -164 -25 12.7
vertex -114 25 3.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -114 25 3.9
vertex -164 -25 12.7
vertex -114 -25 4.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -114 25 3.9
vertex -114 -25 4.9
vertex -64 25 -0.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -64 25 -0.1
vertex -114 -25 4.9
vertex -64 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -64 25 -0.1
vertex -64 -25 -0.1
vertex -14 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 25 -0.1
vertex -64 -25 -0.1
vertex -14 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 25 -0.1
vertex -14 -25 -0.1
vertex 36 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 25 -0.1
vertex -14 -25 -0.1
vertex 36 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 25 -0.1
vertex 36 -25 -0.1
vertex 86 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 25 -0.1
vertex 36 -25 -0.1
vertex 86 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 25 -0.1
vertex 86 -25 -0.1
vertex 136 25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 25 -0.1
vertex 86 -25 -0.1
vertex 136 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 25 -0.1
vertex 136 -25 -0.1
vertex 186 25 1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 186 25 1.6
vertex 136 -25 -0.1
vertex 186 -25 2.3
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 186 25 1.6
vertex 186 -25 2.3
vertex 236 25 12.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 236 25 12.9
vertex 186 -25 2.3
vertex 236 -25 8.5
endloop
endfacet
facet normal -0.5 -0.1 0.8
outer loop
vertex 236 25 12.9
vertex 236 -25 8.5
vertex 286 25 44.1
endloop
endfacet
facet normal -0.5 0 0.8
outer loop
vertex 286 25 44.1
vertex 236 -25 8.5
vertex 286 -25 41.2
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 286 25 44.1
vertex 286 -25 41.2
vertex 336 25 32.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 336 25 32.4
vertex 286 -25 41.2
vertex 336 -25 37.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 336 25 32.4
vertex 336 -25 37.1
vertex 386 25 26.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 386 25 26.6
vertex 336 -25 37.1
vertex 386 -25 24.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 386 25 26.6
vertex 386 -25 24.2
vertex 436 25 20
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 436 25 20
vertex 386 -25 24.2
vertex 436 -25 21.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 436 25 20
vertex 436 -25 21.1
vertex 486 25 25.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 486 25 25.3
vertex 436 -25 21.1
vertex 486 -25 27.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 486 25 25.3
vertex 486 -25 27.1
vertex 536 25 28.8
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 536 25 28.8
vertex 486 -25 27.1
vertex 536 -25 31
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 536 25 28.8
vertex 536 -25 31
vertex 586 25 33.6
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 586 25 33.6
vertex 536 -25 31
vertex 586 -25 41.4
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 586 25 33.6
vertex 586 -25 41.4
vertex 636 25 47.4
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 636 25 47.4
vertex 586 -25 41.4
vertex 636 -25 51.7
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 636 25 47.4
vertex 636 -25 51.7
vertex 686 25 44.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 686 25 44.5
vertex 636 -25 51.7
vertex 686 -25 51.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 686 25 44.5
vertex 686 -25 51.5
vertex 736 25 56.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 736 25 56.5
vertex 686 -25 51.5
vertex 736 -25 51.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 736 25 56.5
vertex 736 -25 51.4
vertex 786 25 51.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 786 25 51.8
vertex 736 -25 51.4
vertex 786 -25 48.2
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -714 -25 90.3
vertex -714 -75 101.1
vertex -664 -25 74.5
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -664 -25 74.5
vertex -714 -75 101.1
vertex -664 -75 83.8
endloop
endfacet
facet normal 0.3 0.2 1
outer loop
vertex -664 -25 74.5
vertex -664 -75 83.8
vertex -614 -25 61.1
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -614 -25 61.1
vertex -664 -75 83.8
vertex -614 -75 77.9
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -614 -25 61.1
vertex -614 -75 77.9
vertex -564 -25 48.3
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -564 -25 48.3
vertex -614 -75 77.9
vertex -564 -75 57.9
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -564 -25 48.3
vertex -564 -75 57.9
vertex -514 -25 47.1
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -514 -25 47.1
vertex -564 -75 57.9
vertex -514 -75 38.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -514 -25 47.1
vertex -514 -75 38.9
vertex -464 -25 40.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -464 -25 40.1
vertex -514 -75 38.9
vertex -464 -75 32.9
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -464 -25 40.1
vertex -464 -75 32.9
vertex -414 -25 30.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -414 -25 30.4
vertex -464 -75 32.9
vertex -414 -75 27.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -414 -25 30.4
vertex -414 -75 27.7
vertex -364 -25 30.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -364 -25 30.2
vertex -414 -75 27.7
vertex -364 -75 26.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -364 -25 30.2
vertex -364 -75 26.2
vertex -314 -25 34
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -314 -25 34
vertex -364 -75 26.2
vertex -314 -75 30.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -314 -25 34
vertex -314 -75 30.8
vertex -264 -25 35.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -264 -25 35.6
vertex -314 -75 30.8
vertex -264 -75 36.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -264 -25 35.6
vertex -264 -75 36.5
vertex -214 -25 39.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -214 -25 39.6
vertex -264 -75 36.5
vertex -214 -75 44
endloop
endfacet
facet normal 0.5 0.1 0.9
outer loop
vertex -214 -25 39.6
vertex -214 -75 44
vertex -164 -25 12.7
endloop
endfacet
facet normal 0.5 0.1 0.9
outer loop
vertex -164 -25 12.7
vertex -214 -75 44
vertex -164 -75 16.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -164 -25 12.7
vertex -164 -75 16.9
vertex -114 -25 4.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -114 -25 4.9
vertex -164 -75 16.9
vertex -114 -75 5.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -114 -25 4.9
vertex -114 -75 5.3
vertex -64 -25 -0.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -64 -25 -0.1
vertex -114 -75 5.3
vertex -64 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -64 -25 -0.1
vertex -64 -75 -0.1
vertex -14 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -25 -0.1
vertex -64 -75 -0.1
vertex -14 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -25 -0.1
vertex -14 -75 -0.1
vertex 36 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -25 -0.1
vertex -14 -75 -0.1
vertex 36 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -25 -0.1
vertex 36 -75 -0.1
vertex 86 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -25 -0.1
vertex 36 -75 -0.1
vertex 86 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -25 -0.1
vertex 86 -75 -0.1
vertex 136 -25 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 -25 -0.1
vertex 86 -75 -0.1
vertex 136 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 -25 -0.1
vertex 136 -75 -0.1
vertex 186 -25 2.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 186 -25 2.3
vertex 136 -75 -0.1
vertex 186 -75 2.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 186 -25 2.3
vertex 186 -75 2.4
vertex 236 -25 8.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 236 -25 8.5
vertex 186 -75 2.4
vertex 236 -75 13.1
endloop
endfacet
facet normal -0.5 0.1 0.8
outer loop
vertex 236 -25 8.5
vertex 236 -75 13.1
vertex 286 -25 41.2
endloop
endfacet
facet normal -0.5 0.1 0.8
outer loop
vertex 286 -25 41.2
vertex 236 -75 13.1
vertex 286 -75 45.7
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 286 -25 41.2
vertex 286 -75 45.7
vertex 336 -25 37.1
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex 336 -25 37.1
vertex 286 -75 45.7
vertex 336 -75 32.5
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 336 -25 37.1
vertex 336 -75 32.5
vertex 386 -25 24.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 386 -25 24.2
vertex 336 -75 32.5
vertex 386 -75 24.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 386 -25 24.2
vertex 386 -75 24.8
vertex 436 -25 21.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 436 -25 21.1
vertex 386 -75 24.8
vertex 436 -75 24.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 436 -25 21.1
vertex 436 -75 24.7
vertex 486 -25 27.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 486 -25 27.1
vertex 436 -75 24.7
vertex 486 -75 29.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 486 -25 27.1
vertex 486 -75 29.9
vertex 536 -25 31
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 536 -25 31
vertex 486 -75 29.9
vertex 536 -75 45
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 536 -25 31
vertex 536 -75 45
vertex 586 -25 41.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 586 -25 41.4
vertex 536 -75 45
vertex 586 -75 51.7
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 586 -25 41.4
vertex 586 -75 51.7
vertex 636 -25 51.7
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 636 -25 51.7
vertex 586 -75 51.7
vertex 636 -75 61.1
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 636 -25 51.7
vertex 636 -75 61.1
vertex 686 -25 51.5
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 686 -25 51.5
vertex 636 -75 61.1
vertex 686 -75 63.1
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 686 -25 51.5
vertex 686 -75 63.1
vertex 736 -25 51.4
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 736 -25 51.4
vertex 686 -75 63.1
vertex 736 -75 66.7
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex 736 -25 51.4
vertex 736 -75 66.7
vertex 786 -25 48.2
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 786 -25 48.2
vertex 736 -75 66.7
vertex 786 -75 68.5
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -714 -75 101.1
vertex -714 -125 111.7
vertex -664 -75 83.8
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -664 -75 83.8
vertex -714 -125 111.7
vertex -664 -125 87.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -664 -75 83.8
vertex -664 -125 87.3
vertex -614 -75 77.9
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -614 -75 77.9
vertex -664 -125 87.3
vertex -614 -125 69.7
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -614 -75 77.9
vertex -614 -125 69.7
vertex -564 -75 57.9
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -564 -75 57.9
vertex -614 -125 69.7
vertex -564 -125 55.2
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -564 -75 57.9
vertex -564 -125 55.2
vertex -514 -75 38.9
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -514 -75 38.9
vertex -564 -125 55.2
vertex -514 -125 34.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -514 -75 38.9
vertex -514 -125 34.4
vertex -464 -75 32.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -464 -75 32.9
vertex -514 -125 34.4
vertex -464 -125 32.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -464 -75 32.9
vertex -464 -125 32.9
vertex -414 -75 27.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -414 -75 27.7
vertex -464 -125 32.9
vertex -414 -125 27.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -414 -75 27.7
vertex -414 -125 27.9
vertex -364 -75 26.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 -75 26.2
vertex -414 -125 27.9
vertex -364 -125 25
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -364 -75 26.2
vertex -364 -125 25
vertex -314 -75 30.8
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -314 -75 30.8
vertex -364 -125 25
vertex -314 -125 30.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -314 -75 30.8
vertex -314 -125 30.5
vertex -264 -75 36.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -264 -75 36.5
vertex -314 -125 30.5
vertex -264 -125 36
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -264 -75 36.5
vertex -264 -125 36
vertex -214 -75 44
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -214 -75 44
vertex -264 -125 36
vertex -214 -125 41.3
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -214 -75 44
vertex -214 -125 41.3
vertex -164 -75 16.9
endloop
endfacet
facet normal 0.2 0.2 0.9
outer loop
vertex -164 -75 16.9
vertex -214 -125 41.3
vertex -164 -125 29.3
endloop
endfacet
facet normal 0.2 0.2 0.9
outer loop
vertex -164 -75 16.9
vertex -164 -125 29.3
vertex -114 -75 5.3
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -114 -75 5.3
vertex -164 -125 29.3
vertex -114 -125 4.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -114 -75 5.3
vertex -114 -125 4.1
vertex -64 -75 -0.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -64 -75 -0.1
vertex -114 -125 4.1
vertex -64 -125 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -64 -75 -0.1
vertex -64 -125 -0.1
vertex -14 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -75 -0.1
vertex -64 -125 -0.1
vertex -14 -125 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -75 -0.1
vertex -14 -125 -0.1
vertex 36 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -75 -0.1
vertex -14 -125 -0.1
vertex 36 -125 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -75 -0.1
vertex 36 -125 -0.1
vertex 86 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -75 -0.1
vertex 36 -125 -0.1
vertex 86 -125 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -75 -0.1
vertex 86 -125 -0.1
vertex 136 -75 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 -75 -0.1
vertex 86 -125 -0.1
vertex 136 -125 -0.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 136 -75 -0.1
vertex 136 -125 -0.1
vertex 186 -75 2.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 186 -75 2.4
vertex 136 -125 -0.1
vertex 186 -125 3.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 186 -75 2.4
vertex 186 -125 3.9
vertex 236 -75 13.1
endloop
endfacet
facet normal -0.5 0.3 0.8
outer loop
vertex 236 -75 13.1
vertex 186 -125 3.9
vertex 236 -125 32.6
endloop
endfacet
facet normal -0.5 0.3 0.8
outer loop
vertex 236 -75 13.1
vertex 236 -125 32.6
vertex 286 -75 45.7
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 286 -75 45.7
vertex 236 -125 32.6
vertex 286 -125 43
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex 286 -75 45.7
vertex 286 -125 43
vertex 336 -75 32.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 336 -75 32.5
vertex 286 -125 43
vertex 336 -125 31.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 336 -75 32.5
vertex 336 -125 31.6
vertex 386 -75 24.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 386 -75 24.8
vertex 336 -125 31.6
vertex 386 -125 28.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 386 -75 24.8
vertex 386 -125 28.5
vertex 436 -75 24.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 436 -75 24.7
vertex 386 -125 28.5
vertex 436 -125 27.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 436 -75 24.7
vertex 436 -125 27.2
vertex 486 -75 29.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 486 -75 29.9
vertex 436 -125 27.2
vertex 486 -125 27.4
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 486 -75 29.9
vertex 486 -125 27.4
vertex 536 -75 45
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 536 -75 45
vertex 486 -125 27.4
vertex 536 -125 32.2
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 536 -75 45
vertex 536 -125 32.2
vertex 586 -75 51.7
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 586 -75 51.7
vertex 536 -125 32.2
vertex 586 -125 41.1
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 586 -75 51.7
vertex 586 -125 41.1
vertex 636 -75 61.1
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 636 -75 61.1
vertex 586 -125 41.1
vertex 636 -125 49.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 636 -75 61.1
vertex 636 -125 49.1
vertex 686 -75 63.1
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 686 -75 63.1
vertex 636 -125 49.1
vertex 686 -125 55.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 686 -75 63.1
vertex 686 -125 55.8
vertex 736 -75 66.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 736 -75 66.7
vertex 686 -125 55.8
vertex 736 -125 62.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 736 -75 66.7
vertex 736 -125 62.7
vertex 786 -75 68.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 786 -75 68.5
vertex 736 -125 62.7
vertex 786 -125 74.2
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -714 -125 111.7
vertex -714 -175 109.1
vertex -664 -125 87.3
endloop
endfacet
facet normal 0.5 -0.1 0.9
outer loop
vertex -664 -125 87.3
vertex -714 -175 109.1
vertex -664 -175 81.1
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -664 -125 87.3
vertex -664 -175 81.1
vertex -614 -125 69.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -614 -125 69.7
vertex -664 -175 81.1
vertex -614 -175 68.3
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -614 -125 69.7
vertex -614 -175 68.3
vertex -564 -125 55.2
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -564 -125 55.2
vertex -614 -175 68.3
vertex -564 -175 53.7
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -564 -125 55.2
vertex -564 -175 53.7
vertex -514 -125 34.4
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -514 -125 34.4
vertex -564 -175 53.7
vertex -514 -175 42.6
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -514 -125 34.4
vertex -514 -175 42.6
vertex -464 -125 32.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -464 -125 32.9
vertex -514 -175 42.6
vertex -464 -175 36.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -464 -125 32.9
vertex -464 -175 36.9
vertex -414 -125 27.9
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -414 -125 27.9
vertex -464 -175 36.9
vertex -414 -175 18.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -414 -125 27.9
vertex -414 -175 18.9
vertex -364 -125 25
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -364 -125 25
vertex -414 -175 18.9
vertex -364 -175 17.3
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -364 -125 25
vertex -364 -175 17.3
vertex -314 -125 30.5
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -314 -125 30.5
vertex -364 -175 17.3
vertex -314 -175 13.6
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex -314 -125 30.5
vertex -314 -175 13.6
vertex -264 -125 36
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -264 -125 36
vertex -314 -175 13.6
vertex -264 -175 23.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -264 -125 36
vertex -264 -175 23.9
vertex -214 -125 41.3
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -214 -125 41.3
vertex -264 -175 23.9
vertex -214 -175 40.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -214 -125 41.3
vertex -214 -175 40.1
vertex -164 -125 29.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -164 -125 29.3
vertex -214 -175 40.1
vertex -164 -175 42.1
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -164 -125 29.3
vertex -164 -175 42.1
vertex -114 -125 4.1
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -114 -125 4.1
vertex -164 -175 42.1
vertex -114 -175 20.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -114 -125 4.1
vertex -114 -175 20.6
vertex -64 -125 -0.1
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -64 -125 -0.1
vertex -114 -175 20.6
vertex -64 -175 4.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -64 -125 -0.1
vertex -64 -175 4.5
vertex -14 -125 -0.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -14 -125 -0.1
vertex -64 -175 4.5
vertex -14 -175 5.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -14 -125 -0.1
vertex -14 -175 5.5
vertex 36 -125 -0.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 36 -125 -0.1
vertex -14 -175 5.5
vertex 36 -175 1.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -125 -0.1
vertex 36 -175 1.8
vertex 86 -125 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -125 -0.1
vertex 36 -175 1.8
vertex 86 -175 0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -125 -0.1
vertex 86 -175 0.7
vertex 136 -125 -0.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 136 -125 -0.1
vertex 86 -175 0.7
vertex 136 -175 4.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 136 -125 -0.1
vertex 136 -175 4.5
vertex 186 -125 3.9
endloop
endfacet
facet normal -0.4 0.4 0.8
outer loop
vertex 186 -125 3.9
vertex 136 -175 4.5
vertex 186 -175 29.7
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 186 -125 3.9
vertex 186 -175 29.7
vertex 236 -125 32.6
endloop
endfacet
facet normal -0.4 0.3 0.9
outer loop
vertex 236 -125 32.6
vertex 186 -175 29.7
vertex 236 -175 50.3
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 236 -125 32.6
vertex 236 -175 50.3
vertex 286 -125 43
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex 286 -125 43
vertex 236 -175 50.3
vertex 286 -175 35.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 286 -125 43
vertex 286 -175 35.4
vertex 336 -125 31.6
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 336 -125 31.6
vertex 286 -175 35.4
vertex 336 -175 27.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 336 -125 31.6
vertex 336 -175 27.5
vertex 386 -125 28.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 386 -125 28.5
vertex 336 -175 27.5
vertex 386 -175 21.6
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 386 -125 28.5
vertex 386 -175 21.6
vertex 436 -125 27.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 436 -125 27.2
vertex 386 -175 21.6
vertex 436 -175 24.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 436 -125 27.2
vertex 436 -175 24.7
vertex 486 -125 27.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 486 -125 27.4
vertex 436 -175 24.7
vertex 486 -175 26.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 486 -125 27.4
vertex 486 -175 26.4
vertex 536 -125 32.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 536 -125 32.2
vertex 486 -175 26.4
vertex 536 -175 26.9
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 536 -125 32.2
vertex 536 -175 26.9
vertex 586 -125 41.1
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex 586 -125 41.1
vertex 536 -175 26.9
vertex 586 -175 18.4
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 586 -125 41.1
vertex 586 -175 18.4
vertex 636 -125 49.1
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 636 -125 49.1
vertex 586 -175 18.4
vertex 636 -175 25.8
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 636 -125 49.1
vertex 636 -175 25.8
vertex 686 -125 55.8
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 686 -125 55.8
vertex 636 -175 25.8
vertex 686 -175 33.4
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 686 -125 55.8
vertex 686 -175 33.4
vertex 736 -125 62.7
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 736 -125 62.7
vertex 686 -175 33.4
vertex 736 -175 41
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 736 -125 62.7
vertex 736 -175 41
vertex 786 -125 74.2
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 786 -125 74.2
vertex 736 -175 41
vertex 786 -175 52.5
endloop
endfacet
facet normal 0.5 -0.2 0.9
outer loop
vertex -714 -175 109.1
vertex -714 -225 99.8
vertex -664 -175 81.1
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -664 -175 81.1
vertex -714 -225 99.8
vertex -664 -225 92.1
endloop
endfacet
facet normal 0.2 0.2 0.9
outer loop
vertex -664 -175 81.1
vertex -664 -225 92.1
vertex -614 -175 68.3
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -614 -175 68.3
vertex -664 -225 92.1
vertex -614 -225 69.6
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -614 -175 68.3
vertex -614 -225 69.6
vertex -564 -175 53.7
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -564 -175 53.7
vertex -614 -225 69.6
vertex -564 -225 45.3
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -564 -175 53.7
vertex -564 -225 45.3
vertex -514 -175 42.6
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -514 -175 42.6
vertex -564 -225 45.3
vertex -514 -225 30.4
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -514 -175 42.6
vertex -514 -225 30.4
vertex -464 -175 36.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -464 -175 36.9
vertex -514 -225 30.4
vertex -464 -225 25.9
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -464 -175 36.9
vertex -464 -225 25.9
vertex -414 -175 18.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -414 -175 18.9
vertex -464 -225 25.9
vertex -414 -225 20
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -414 -175 18.9
vertex -414 -225 20
vertex -364 -175 17.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -364 -175 17.3
vertex -414 -225 20
vertex -364 -225 19.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 -175 17.3
vertex -364 -225 19.8
vertex -314 -175 13.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -314 -175 13.6
vertex -364 -225 19.8
vertex -314 -225 19.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -314 -175 13.6
vertex -314 -225 19.7
vertex -264 -175 23.9
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -264 -175 23.9
vertex -314 -225 19.7
vertex -264 -225 24.4
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -264 -175 23.9
vertex -264 -225 24.4
vertex -214 -175 40.1
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -214 -175 40.1
vertex -264 -225 24.4
vertex -214 -225 38.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -214 -175 40.1
vertex -214 -225 38.2
vertex -164 -175 42.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -164 -175 42.1
vertex -214 -225 38.2
vertex -164 -225 33.5
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -164 -175 42.1
vertex -164 -225 33.5
vertex -114 -175 20.6
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex -114 -175 20.6
vertex -164 -225 33.5
vertex -114 -225 42
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -114 -175 20.6
vertex -114 -225 42
vertex -64 -175 4.5
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -64 -175 4.5
vertex -114 -225 42
vertex -64 -225 29.8
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex -64 -175 4.5
vertex -64 -225 29.8
vertex -14 -175 5.5
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -14 -175 5.5
vertex -64 -225 29.8
vertex -14 -225 22
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -14 -175 5.5
vertex -14 -225 22
vertex 36 -175 1.8
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex 36 -175 1.8
vertex -14 -225 22
vertex 36 -225 18.4
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 36 -175 1.8
vertex 36 -225 18.4
vertex 86 -175 0.7
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 86 -175 0.7
vertex 36 -225 18.4
vertex 86 -225 22.9
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 86 -175 0.7
vertex 86 -225 22.9
vertex 136 -175 4.5
endloop
endfacet
facet normal -0.2 0.5 0.8
outer loop
vertex 136 -175 4.5
vertex 86 -225 22.9
vertex 136 -225 34.4
endloop
endfacet
facet normal -0.4 0.5 0.8
outer loop
vertex 136 -175 4.5
vertex 136 -225 34.4
vertex 186 -175 29.7
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 186 -175 29.7
vertex 136 -225 34.4
vertex 186 -225 49.3
endloop
endfacet
facet normal -0.4 0.3 0.9
outer loop
vertex 186 -175 29.7
vertex 186 -225 49.3
vertex 236 -175 50.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 236 -175 50.3
vertex 186 -225 49.3
vertex 236 -225 43.8
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex 236 -175 50.3
vertex 236 -225 43.8
vertex 286 -175 35.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 286 -175 35.4
vertex 236 -225 43.8
vertex 286 -225 43.1
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex 286 -175 35.4
vertex 286 -225 43.1
vertex 336 -175 27.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 336 -175 27.5
vertex 286 -225 43.1
vertex 336 -225 34.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 336 -175 27.5
vertex 336 -225 34.8
vertex 386 -175 21.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 386 -175 21.6
vertex 336 -225 34.8
vertex 386 -225 28
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 386 -175 21.6
vertex 386 -225 28
vertex 436 -175 24.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 436 -175 24.7
vertex 386 -225 28
vertex 436 -225 27.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 436 -175 24.7
vertex 436 -225 27.3
vertex 486 -175 26.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 486 -175 26.4
vertex 436 -225 27.3
vertex 486 -225 28.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 486 -175 26.4
vertex 486 -225 28.7
vertex 536 -175 26.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 536 -175 26.9
vertex 486 -225 28.7
vertex 536 -225 30.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 536 -175 26.9
vertex 536 -225 30.5
vertex 586 -175 18.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 586 -175 18.4
vertex 536 -225 30.5
vertex 586 -225 28.1
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 586 -175 18.4
vertex 586 -225 28.1
vertex 636 -175 25.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 636 -175 25.8
vertex 586 -225 28.1
vertex 636 -225 22.4
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 636 -175 25.8
vertex 636 -225 22.4
vertex 686 -175 33.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 686 -175 33.4
vertex 636 -225 22.4
vertex 686 -225 23
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 686 -175 33.4
vertex 686 -225 23
vertex 736 -175 41
endloop
endfacet
facet normal -0.3 -0.1 1
outer loop
vertex 736 -175 41
vertex 686 -225 23
vertex 736 -225 36.9
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 736 -175 41
vertex 736 -225 36.9
vertex 786 -175 52.5
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 786 -175 52.5
vertex 736 -225 36.9
vertex 786 -225 45.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -714 -225 99.8
vertex -714 -275 94.4
vertex -664 -225 92.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -664 -225 92.1
vertex -714 -275 94.4
vertex -664 -275 88.5
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -664 -225 92.1
vertex -664 -275 88.5
vertex -614 -225 69.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -614 -225 69.6
vertex -664 -275 88.5
vertex -614 -275 81.8
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -614 -225 69.6
vertex -614 -275 81.8
vertex -564 -225 45.3
endloop
endfacet
facet normal 0.2 0.5 0.9
outer loop
vertex -564 -225 45.3
vertex -614 -275 81.8
vertex -564 -275 72.4
endloop
endfacet
facet normal 0.3 0.5 0.9
outer loop
vertex -564 -225 45.3
vertex -564 -275 72.4
vertex -514 -225 30.4
endloop
endfacet
facet normal 0.5 0.2 0.8
outer loop
vertex -514 -225 30.4
vertex -564 -275 72.4
vertex -514 -275 40.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -514 -225 30.4
vertex -514 -275 40.9
vertex -464 -225 25.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -464 -225 25.9
vertex -514 -275 40.9
vertex -464 -275 32.5
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -464 -225 25.9
vertex -464 -275 32.5
vertex -414 -225 20
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -414 -225 20
vertex -464 -275 32.5
vertex -414 -275 32.1
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -414 -225 20
vertex -414 -275 32.1
vertex -364 -225 19.8
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -364 -225 19.8
vertex -414 -275 32.1
vertex -364 -275 31.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -364 -225 19.8
vertex -364 -275 31.7
vertex -314 -225 19.7
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -314 -225 19.7
vertex -364 -275 31.7
vertex -314 -275 22.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -314 -225 19.7
vertex -314 -275 22.6
vertex -264 -225 24.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -264 -225 24.4
vertex -314 -275 22.6
vertex -264 -275 19.9
endloop
endfacet
facet normal -0.3 -0.1 1
outer loop
vertex -264 -225 24.4
vertex -264 -275 19.9
vertex -214 -225 38.2
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -214 -225 38.2
vertex -264 -275 19.9
vertex -214 -275 31.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -214 -225 38.2
vertex -214 -275 31.9
vertex -164 -225 33.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -164 -225 33.5
vertex -214 -275 31.9
vertex -164 -275 30.1
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -164 -225 33.5
vertex -164 -275 30.1
vertex -114 -225 42
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -114 -225 42
vertex -164 -275 30.1
vertex -114 -275 36.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -114 -225 42
vertex -114 -275 36.4
vertex -64 -225 29.8
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -64 -225 29.8
vertex -114 -275 36.4
vertex -64 -275 37.6
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -64 -225 29.8
vertex -64 -275 37.6
vertex -14 -225 22
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -14 -225 22
vertex -64 -275 37.6
vertex -14 -275 41.7
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -14 -225 22
vertex -14 -275 41.7
vertex 36 -225 18.4
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 36 -225 18.4
vertex -14 -275 41.7
vertex 36 -275 41.9
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 36 -225 18.4
vertex 36 -275 41.9
vertex 86 -225 22.9
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 86 -225 22.9
vertex 36 -275 41.9
vertex 86 -275 39.7
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 86 -225 22.9
vertex 86 -275 39.7
vertex 136 -225 34.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 136 -225 34.4
vertex 86 -275 39.7
vertex 136 -275 44.2
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 136 -225 34.4
vertex 136 -275 44.2
vertex 186 -225 49.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 186 -225 49.3
vertex 136 -275 44.2
vertex 186 -275 46.2
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 186 -225 49.3
vertex 186 -275 46.2
vertex 236 -225 43.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 236 -225 43.8
vertex 186 -275 46.2
vertex 236 -275 43.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 236 -225 43.8
vertex 236 -275 43.5
vertex 286 -225 43.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 286 -225 43.1
vertex 236 -275 43.5
vertex 286 -275 39
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 286 -225 43.1
vertex 286 -275 39
vertex 336 -225 34.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 336 -225 34.8
vertex 286 -275 39
vertex 336 -275 27.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 336 -225 34.8
vertex 336 -275 27.3
vertex 386 -225 28
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 -225 28
vertex 336 -275 27.3
vertex 386 -275 27.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 -225 28
vertex 386 -275 27.4
vertex 436 -225 27.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 436 -225 27.3
vertex 386 -275 27.4
vertex 436 -275 34
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 436 -225 27.3
vertex 436 -275 34
vertex 486 -225 28.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 486 -225 28.7
vertex 436 -275 34
vertex 486 -275 34.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 486 -225 28.7
vertex 486 -275 34.4
vertex 536 -225 30.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 536 -225 30.5
vertex 486 -275 34.4
vertex 536 -275 36.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 536 -225 30.5
vertex 536 -275 36.2
vertex 586 -225 28.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 586 -225 28.1
vertex 536 -275 36.2
vertex 586 -275 28.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 586 -225 28.1
vertex 586 -275 28.4
vertex 636 -225 22.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 636 -225 22.4
vertex 586 -275 28.4
vertex 636 -275 27.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 636 -225 22.4
vertex 636 -275 27.4
vertex 686 -225 23
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 686 -225 23
vertex 636 -275 27.4
vertex 686 -275 25.2
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 686 -225 23
vertex 686 -275 25.2
vertex 736 -225 36.9
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 736 -225 36.9
vertex 686 -275 25.2
vertex 736 -275 23.4
endloop
endfacet
facet normal -0.2 -0.3 1
outer loop
vertex 736 -225 36.9
vertex 736 -275 23.4
vertex 786 -225 45.8
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 786 -225 45.8
vertex 736 -275 23.4
vertex 786 -275 31.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -714 -275 94.4
vertex -714 -325 84.9
vertex -664 -275 88.5
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex -664 -275 88.5
vertex -714 -325 84.9
vertex -664 -325 68.4
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -664 -275 88.5
vertex -664 -325 68.4
vertex -614 -275 81.8
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -614 -275 81.8
vertex -664 -325 68.4
vertex -614 -325 76.2
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -614 -275 81.8
vertex -614 -325 76.2
vertex -564 -275 72.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -564 -275 72.4
vertex -614 -325 76.2
vertex -564 -325 74.6
endloop
endfacet
facet normal 0.5 0 0.8
outer loop
vertex -564 -275 72.4
vertex -564 -325 74.6
vertex -514 -275 40.9
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -514 -275 40.9
vertex -564 -325 74.6
vertex -514 -325 67
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -514 -275 40.9
vertex -514 -325 67
vertex -464 -275 32.5
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -464 -275 32.5
vertex -514 -325 67
vertex -464 -325 42.8
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -464 -275 32.5
vertex -464 -325 42.8
vertex -414 -275 32.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -414 -275 32.1
vertex -464 -325 42.8
vertex -414 -325 38.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -414 -275 32.1
vertex -414 -325 38.9
vertex -364 -275 31.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -364 -275 31.7
vertex -414 -325 38.9
vertex -364 -325 38.2
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -364 -275 31.7
vertex -364 -325 38.2
vertex -314 -275 22.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -314 -275 22.6
vertex -364 -325 38.2
vertex -314 -325 34.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -314 -275 22.6
vertex -314 -325 34.2
vertex -264 -275 19.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -264 -275 19.9
vertex -314 -325 34.2
vertex -264 -325 28.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -264 -275 19.9
vertex -264 -325 28.5
vertex -214 -275 31.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -214 -275 31.9
vertex -264 -325 28.5
vertex -214 -325 25.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -214 -275 31.9
vertex -214 -325 25.2
vertex -164 -275 30.1
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -164 -275 30.1
vertex -214 -325 25.2
vertex -164 -325 33
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -164 -275 30.1
vertex -164 -325 33
vertex -114 -275 36.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -114 -275 36.4
vertex -164 -325 33
vertex -114 -325 35.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -114 -275 36.4
vertex -114 -325 35.2
vertex -64 -275 37.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -64 -275 37.6
vertex -114 -325 35.2
vertex -64 -325 32
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -64 -275 37.6
vertex -64 -325 32
vertex -14 -275 41.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -14 -275 41.7
vertex -64 -325 32
vertex -14 -325 38.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -14 -275 41.7
vertex -14 -325 38.5
vertex 36 -275 41.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 36 -275 41.9
vertex -14 -325 38.5
vertex 36 -325 32.7
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 36 -275 41.9
vertex 36 -325 32.7
vertex 86 -275 39.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 86 -275 39.7
vertex 36 -325 32.7
vertex 86 -325 32.6
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 86 -275 39.7
vertex 86 -325 32.6
vertex 136 -275 44.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 136 -275 44.2
vertex 86 -325 32.6
vertex 136 -325 33.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 136 -275 44.2
vertex 136 -325 33.4
vertex 186 -275 46.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 186 -275 46.2
vertex 136 -325 33.4
vertex 186 -325 35.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 186 -275 46.2
vertex 186 -325 35.9
vertex 236 -275 43.5
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 236 -275 43.5
vertex 186 -325 35.9
vertex 236 -325 31.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 236 -275 43.5
vertex 236 -325 31.1
vertex 286 -275 39
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 286 -275 39
vertex 236 -325 31.1
vertex 286 -325 30.4
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 286 -275 39
vertex 286 -325 30.4
vertex 336 -275 27.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 336 -275 27.3
vertex 286 -325 30.4
vertex 336 -325 24.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 336 -275 27.3
vertex 336 -325 24.9
vertex 386 -275 27.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 -275 27.4
vertex 336 -325 24.9
vertex 386 -325 26.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 386 -275 27.4
vertex 386 -325 26.5
vertex 436 -275 34
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 436 -275 34
vertex 386 -325 26.5
vertex 436 -325 30.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 436 -275 34
vertex 436 -325 30.7
vertex 486 -275 34.4
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 486 -275 34.4
vertex 436 -325 30.7
vertex 486 -325 46.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 486 -275 34.4
vertex 486 -325 46.3
vertex 536 -275 36.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 536 -275 36.2
vertex 486 -325 46.3
vertex 536 -325 41.6
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 536 -275 36.2
vertex 536 -325 41.6
vertex 586 -275 28.4
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex 586 -275 28.4
vertex 536 -325 41.6
vertex 586 -325 25.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 586 -275 28.4
vertex 586 -325 25.1
vertex 636 -275 27.4
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 636 -275 27.4
vertex 586 -325 25.1
vertex 636 -325 33.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 636 -275 27.4
vertex 636 -325 33.6
vertex 686 -275 25.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 686 -275 25.2
vertex 636 -325 33.6
vertex 686 -325 22.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 686 -275 25.2
vertex 686 -325 22.8
vertex 736 -275 23.4
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 736 -275 23.4
vertex 686 -325 22.8
vertex 736 -325 34
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 736 -275 23.4
vertex 736 -325 34
vertex 786 -275 31.1
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 786 -275 31.1
vertex 736 -325 34
vertex 786 -325 39.7
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -714 -325 84.9
vertex -714 -375 53
vertex -664 -325 68.4
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -664 -325 68.4
vertex -714 -375 53
vertex -664 -375 56.5
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -664 -325 68.4
vertex -664 -375 56.5
vertex -614 -325 76.2
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -614 -325 76.2
vertex -664 -375 56.5
vertex -614 -375 68.3
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -614 -325 76.2
vertex -614 -375 68.3
vertex -564 -325 74.6
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -564 -325 74.6
vertex -614 -375 68.3
vertex -564 -375 63.5
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -564 -325 74.6
vertex -564 -375 63.5
vertex -514 -325 67
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -514 -325 67
vertex -564 -375 63.5
vertex -514 -375 67.3
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -514 -325 67
vertex -514 -375 67.3
vertex -464 -325 42.8
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -464 -325 42.8
vertex -514 -375 67.3
vertex -464 -375 57.7
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -464 -325 42.8
vertex -464 -375 57.7
vertex -414 -325 38.9
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -414 -325 38.9
vertex -464 -375 57.7
vertex -414 -375 60.4
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -414 -325 38.9
vertex -414 -375 60.4
vertex -364 -325 38.2
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -364 -325 38.2
vertex -414 -375 60.4
vertex -364 -375 42
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -364 -325 38.2
vertex -364 -375 42
vertex -314 -325 34.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -314 -325 34.2
vertex -364 -375 42
vertex -314 -375 38.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -314 -325 34.2
vertex -314 -375 38.3
vertex -264 -325 28.5
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -264 -325 28.5
vertex -314 -375 38.3
vertex -264 -375 31.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -264 -325 28.5
vertex -264 -375 31.9
vertex -214 -325 25.2
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -214 -325 25.2
vertex -264 -375 31.9
vertex -214 -375 18.9
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -214 -325 25.2
vertex -214 -375 18.9
vertex -164 -325 33
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -164 -325 33
vertex -214 -375 18.9
vertex -164 -375 23.6
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -164 -325 33
vertex -164 -375 23.6
vertex -114 -325 35.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -114 -325 35.2
vertex -164 -375 23.6
vertex -114 -375 29.7
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -114 -325 35.2
vertex -114 -375 29.7
vertex -64 -325 32
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -64 -325 32
vertex -114 -375 29.7
vertex -64 -375 26.1
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -64 -325 32
vertex -64 -375 26.1
vertex -14 -325 38.5
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -14 -325 38.5
vertex -64 -375 26.1
vertex -14 -375 21.9
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -14 -325 38.5
vertex -14 -375 21.9
vertex 36 -325 32.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 36 -325 32.7
vertex -14 -375 21.9
vertex 36 -375 29.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 36 -325 32.7
vertex 36 -375 29.3
vertex 86 -325 32.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 86 -325 32.6
vertex 36 -375 29.3
vertex 86 -375 26.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 86 -325 32.6
vertex 86 -375 26.3
vertex 136 -325 33.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 136 -325 33.4
vertex 86 -375 26.3
vertex 136 -375 26.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 136 -325 33.4
vertex 136 -375 26.7
vertex 186 -325 35.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 186 -325 35.9
vertex 136 -375 26.7
vertex 186 -375 23.8
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 186 -325 35.9
vertex 186 -375 23.8
vertex 236 -325 31.1
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 236 -325 31.1
vertex 186 -375 23.8
vertex 236 -375 27.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 236 -325 31.1
vertex 236 -375 27.8
vertex 286 -325 30.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 286 -325 30.4
vertex 236 -375 27.8
vertex 286 -375 31
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 286 -325 30.4
vertex 286 -375 31
vertex 336 -325 24.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 336 -325 24.9
vertex 286 -375 31
vertex 336 -375 25.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 336 -325 24.9
vertex 336 -375 25.8
vertex 386 -325 26.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 386 -325 26.5
vertex 336 -375 25.8
vertex 386 -375 25.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 386 -325 26.5
vertex 386 -375 25.1
vertex 436 -325 30.7
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex 436 -325 30.7
vertex 386 -375 25.1
vertex 436 -375 16.5
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 436 -325 30.7
vertex 436 -375 16.5
vertex 486 -325 46.3
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 486 -325 46.3
vertex 436 -375 16.5
vertex 486 -375 35.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 486 -325 46.3
vertex 486 -375 35.3
vertex 536 -325 41.6
endloop
endfacet
facet normal -0.4 0.3 0.9
outer loop
vertex 536 -325 41.6
vertex 486 -375 35.3
vertex 536 -375 59.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex 536 -325 41.6
vertex 536 -375 59.9
vertex 586 -325 25.1
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex 586 -325 25.1
vertex 536 -375 59.9
vertex 586 -375 55
endloop
endfacet
facet normal -0.1 0.5 0.8
outer loop
vertex 586 -325 25.1
vertex 586 -375 55
vertex 636 -325 33.6
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex 636 -325 33.6
vertex 586 -375 55
vertex 636 -375 33.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 636 -325 33.6
vertex 636 -375 33.5
vertex 686 -325 22.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 686 -325 22.8
vertex 636 -375 33.5
vertex 686 -375 27.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 686 -325 22.8
vertex 686 -375 27.7
vertex 736 -325 34
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 736 -325 34
vertex 686 -375 27.7
vertex 736 -375 34.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 736 -325 34
vertex 736 -375 34.7
vertex 786 -325 39.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 786 -325 39.7
vertex 736 -375 34.7
vertex 786 -375 45.8
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -714 -375 53
vertex -714 -425 42.6
vertex -664 -375 56.5
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -664 -375 56.5
vertex -714 -425 42.6
vertex -664 -425 46.5
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -664 -375 56.5
vertex -664 -425 46.5
vertex -614 -375 68.3
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex -614 -375 68.3
vertex -664 -425 46.5
vertex -614 -425 46.6
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -614 -375 68.3
vertex -614 -425 46.6
vertex -564 -375 63.5
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -564 -375 63.5
vertex -614 -425 46.6
vertex -564 -425 62.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -564 -375 63.5
vertex -564 -425 62.6
vertex -514 -375 67.3
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -514 -375 67.3
vertex -564 -425 62.6
vertex -514 -425 71.7
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -514 -375 67.3
vertex -514 -425 71.7
vertex -464 -375 57.7
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -464 -375 57.7
vertex -514 -425 71.7
vertex -464 -425 63
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -464 -375 57.7
vertex -464 -425 63
vertex -414 -375 60.4
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -414 -375 60.4
vertex -464 -425 63
vertex -414 -425 47.8
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -414 -375 60.4
vertex -414 -425 47.8
vertex -364 -375 42
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 -375 42
vertex -414 -425 47.8
vertex -364 -425 42.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -364 -375 42
vertex -364 -425 42.5
vertex -314 -375 38.3
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -314 -375 38.3
vertex -364 -425 42.5
vertex -314 -425 47.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -314 -375 38.3
vertex -314 -425 47.6
vertex -264 -375 31.9
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -264 -375 31.9
vertex -314 -425 47.6
vertex -264 -425 39.8
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -264 -375 31.9
vertex -264 -425 39.8
vertex -214 -375 18.9
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -214 -375 18.9
vertex -264 -425 39.8
vertex -214 -425 29.5
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -214 -375 18.9
vertex -214 -425 29.5
vertex -164 -375 23.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -164 -375 23.6
vertex -214 -425 29.5
vertex -164 -425 29.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -164 -375 23.6
vertex -164 -425 29.8
vertex -114 -375 29.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -114 -375 29.7
vertex -164 -425 29.8
vertex -114 -425 30.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -114 -375 29.7
vertex -114 -425 30.9
vertex -64 -375 26.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -64 -375 26.1
vertex -114 -425 30.9
vertex -64 -425 24.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -64 -375 26.1
vertex -64 -425 24.1
vertex -14 -375 21.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -375 21.9
vertex -64 -425 24.1
vertex -14 -425 22.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -14 -375 21.9
vertex -14 -425 22.4
vertex 36 -375 29.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 36 -375 29.3
vertex -14 -425 22.4
vertex 36 -425 22.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 36 -375 29.3
vertex 36 -425 22.1
vertex 86 -375 26.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 86 -375 26.3
vertex 36 -425 22.1
vertex 86 -425 22.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 86 -375 26.3
vertex 86 -425 22.2
vertex 136 -375 26.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 136 -375 26.7
vertex 86 -425 22.2
vertex 136 -425 27.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 136 -375 26.7
vertex 136 -425 27.1
vertex 186 -375 23.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 186 -375 23.8
vertex 136 -425 27.1
vertex 186 -425 25.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 186 -375 23.8
vertex 186 -425 25.4
vertex 236 -375 27.8
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 236 -375 27.8
vertex 186 -425 25.4
vertex 236 -425 33.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 236 -375 27.8
vertex 236 -425 33.7
vertex 286 -375 31
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 286 -375 31
vertex 236 -425 33.7
vertex 286 -425 31.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 286 -375 31
vertex 286 -425 31.8
vertex 336 -375 25.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 336 -375 25.8
vertex 286 -425 31.8
vertex 336 -425 31.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 336 -375 25.8
vertex 336 -425 31.6
vertex 386 -375 25.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 386 -375 25.1
vertex 336 -425 31.6
vertex 386 -425 29.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 386 -375 25.1
vertex 386 -425 29.9
vertex 436 -375 16.5
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 436 -375 16.5
vertex 386 -425 29.9
vertex 436 -425 26
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 436 -375 16.5
vertex 436 -425 26
vertex 486 -375 35.3
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 486 -375 35.3
vertex 436 -425 26
vertex 486 -425 37.2
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 486 -375 35.3
vertex 486 -425 37.2
vertex 536 -375 59.9
endloop
endfacet
facet normal -0.5 0.1 0.9
outer loop
vertex 536 -375 59.9
vertex 486 -425 37.2
vertex 536 -425 63
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 536 -375 59.9
vertex 536 -425 63
vertex 586 -375 55
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 586 -375 55
vertex 536 -425 63
vertex 586 -425 59.8
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex 586 -375 55
vertex 586 -425 59.8
vertex 636 -375 33.5
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 636 -375 33.5
vertex 586 -425 59.8
vertex 636 -425 54.6
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 636 -375 33.5
vertex 636 -425 54.6
vertex 686 -375 27.7
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 686 -375 27.7
vertex 636 -425 54.6
vertex 686 -425 47.6
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 686 -375 27.7
vertex 686 -425 47.6
vertex 736 -375 34.7
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 736 -375 34.7
vertex 686 -425 47.6
vertex 736 -425 44.4
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 736 -375 34.7
vertex 736 -425 44.4
vertex 786 -375 45.8
endloop
endfacet
facet normal -0.4 0.3 0.9
outer loop
vertex 786 -375 45.8
vertex 736 -425 44.4
vertex 786 -425 65.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -714 -425 42.6
vertex -714 -475 38.6
vertex -664 -425 46.5
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -664 -425 46.5
vertex -714 -475 38.6
vertex -664 -475 41.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -664 -425 46.5
vertex -664 -475 41.5
vertex -614 -425 46.6
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -614 -425 46.6
vertex -664 -475 41.5
vertex -614 -475 49.2
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -614 -425 46.6
vertex -614 -475 49.2
vertex -564 -425 62.6
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex -564 -425 62.6
vertex -614 -475 49.2
vertex -564 -475 65.9
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -564 -425 62.6
vertex -564 -475 65.9
vertex -514 -425 71.7
endloop
endfacet
facet normal -0.4 0.3 0.9
outer loop
vertex -514 -425 71.7
vertex -564 -475 65.9
vertex -514 -475 86.5
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -514 -425 71.7
vertex -514 -475 86.5
vertex -464 -425 63
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -464 -425 63
vertex -514 -475 86.5
vertex -464 -475 79.6
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -464 -425 63
vertex -464 -475 79.6
vertex -414 -425 47.8
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -414 -425 47.8
vertex -464 -475 79.6
vertex -414 -475 73.9
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -414 -425 47.8
vertex -414 -475 73.9
vertex -364 -425 42.5
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex -364 -425 42.5
vertex -414 -475 73.9
vertex -364 -475 71.2
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex -364 -425 42.5
vertex -364 -475 71.2
vertex -314 -425 47.6
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -314 -425 47.6
vertex -364 -475 71.2
vertex -314 -475 54.6
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -314 -425 47.6
vertex -314 -475 54.6
vertex -264 -425 39.8
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -264 -425 39.8
vertex -314 -475 54.6
vertex -264 -475 46
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -264 -425 39.8
vertex -264 -475 46
vertex -214 -425 29.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -214 -425 29.5
vertex -264 -475 46
vertex -214 -475 33.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -214 -425 29.5
vertex -214 -475 33.9
vertex -164 -425 29.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -164 -425 29.8
vertex -214 -475 33.9
vertex -164 -475 34.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -164 -425 29.8
vertex -164 -475 34.4
vertex -114 -425 30.9
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex -114 -425 30.9
vertex -164 -475 34.4
vertex -114 -475 51.6
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -114 -425 30.9
vertex -114 -475 51.6
vertex -64 -425 24.1
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -64 -425 24.1
vertex -114 -475 51.6
vertex -64 -475 25.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -64 -425 24.1
vertex -64 -475 25.9
vertex -14 -425 22.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -14 -425 22.4
vertex -64 -475 25.9
vertex -14 -475 27.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -14 -425 22.4
vertex -14 -475 27.6
vertex 36 -425 22.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -425 22.1
vertex -14 -475 27.6
vertex 36 -475 26.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -425 22.1
vertex 36 -475 26.4
vertex 86 -425 22.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 -425 22.2
vertex 36 -475 26.4
vertex 86 -475 28.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 86 -425 22.2
vertex 86 -475 28.9
vertex 136 -425 27.1
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 136 -425 27.1
vertex 86 -475 28.9
vertex 136 -475 36.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 136 -425 27.1
vertex 136 -475 36.7
vertex 186 -425 25.4
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 186 -425 25.4
vertex 136 -475 36.7
vertex 186 -475 33.4
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 186 -425 25.4
vertex 186 -475 33.4
vertex 236 -425 33.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 236 -425 33.7
vertex 186 -475 33.4
vertex 236 -475 39.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 236 -425 33.7
vertex 236 -475 39.2
vertex 286 -425 31.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 286 -425 31.8
vertex 236 -475 39.2
vertex 286 -475 44.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 286 -425 31.8
vertex 286 -475 44.4
vertex 336 -425 31.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 336 -425 31.6
vertex 286 -475 44.4
vertex 336 -475 41.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 336 -425 31.6
vertex 336 -475 41.7
vertex 386 -425 29.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 386 -425 29.9
vertex 336 -475 41.7
vertex 386 -475 32.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 386 -425 29.9
vertex 386 -475 32.2
vertex 436 -425 26
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 436 -425 26
vertex 386 -475 32.2
vertex 436 -475 29.6
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 436 -425 26
vertex 436 -475 29.6
vertex 486 -425 37.2
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 486 -425 37.2
vertex 436 -475 29.6
vertex 486 -475 43.7
endloop
endfacet
facet normal -0.5 0.1 0.9
outer loop
vertex 486 -425 37.2
vertex 486 -475 43.7
vertex 536 -425 63
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 536 -425 63
vertex 486 -475 43.7
vertex 536 -475 67.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 536 -425 63
vertex 536 -475 67.4
vertex 586 -425 59.8
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 586 -425 59.8
vertex 536 -475 67.4
vertex 586 -475 73.1
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex 586 -425 59.8
vertex 586 -475 73.1
vertex 636 -425 54.6
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 636 -425 54.6
vertex 586 -475 73.1
vertex 636 -475 72.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex 636 -425 54.6
vertex 636 -475 72.6
vertex 686 -425 47.6
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex 686 -425 47.6
vertex 636 -475 72.6
vertex 686 -475 52.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 686 -425 47.6
vertex 686 -475 52.3
vertex 736 -425 44.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 736 -425 44.4
vertex 686 -475 52.3
vertex 736 -475 49.8
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 736 -425 44.4
vertex 736 -475 49.8
vertex 786 -425 65.8
endloop
endfacet
facet normal -0.3 0 0.9
outer loop
vertex 786 -425 65.8
vertex 736 -475 49.8
vertex 786 -475 67.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -714 -475 38.6
vertex -714 -525 36.6
vertex -664 -475 41.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -664 -475 41.5
vertex -714 -525 36.6
vertex -664 -525 45
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -664 -475 41.5
vertex -664 -525 45
vertex -614 -475 49.2
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex -614 -475 49.2
vertex -664 -525 45
vertex -614 -525 62.2
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex -614 -475 49.2
vertex -614 -525 62.2
vertex -564 -475 65.9
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -564 -475 65.9
vertex -614 -525 62.2
vertex -564 -525 75.1
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex -564 -475 65.9
vertex -564 -525 75.1
vertex -514 -475 86.5
endloop
endfacet
facet normal -0.5 0.3 0.8
outer loop
vertex -514 -475 86.5
vertex -564 -525 75.1
vertex -514 -525 108.4
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -514 -475 86.5
vertex -514 -525 108.4
vertex -464 -475 79.6
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -464 -475 79.6
vertex -514 -525 108.4
vertex -464 -525 79.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -464 -475 79.6
vertex -464 -525 79.7
vertex -414 -475 73.9
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -414 -475 73.9
vertex -464 -525 79.7
vertex -414 -525 64.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -414 -475 73.9
vertex -414 -525 64.3
vertex -364 -475 71.2
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -364 -475 71.2
vertex -414 -525 64.3
vertex -364 -525 72.2
endloop
endfacet
facet normal 0.3 0 0.9
outer loop
vertex -364 -475 71.2
vertex -364 -525 72.2
vertex -314 -475 54.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -314 -475 54.6
vertex -364 -525 72.2
vertex -314 -525 66.4
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -314 -475 54.6
vertex -314 -525 66.4
vertex -264 -475 46
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -264 -475 46
vertex -314 -525 66.4
vertex -264 -525 50.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -264 -475 46
vertex -264 -525 50.1
vertex -214 -475 33.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -214 -475 33.9
vertex -264 -525 50.1
vertex -214 -525 37.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -214 -475 33.9
vertex -214 -525 37.5
vertex -164 -475 34.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -164 -475 34.4
vertex -214 -525 37.5
vertex -164 -525 39.6
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex -164 -475 34.4
vertex -164 -525 39.6
vertex -114 -475 51.6
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex -114 -475 51.6
vertex -164 -525 39.6
vertex -114 -525 59.1
endloop
endfacet
facet normal 0.5 0.1 0.9
outer loop
vertex -114 -475 51.6
vertex -114 -525 59.1
vertex -64 -475 25.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -64 -475 25.9
vertex -114 -525 59.1
vertex -64 -525 41.9
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -64 -475 25.9
vertex -64 -525 41.9
vertex -14 -475 27.6
endloop
endfacet
facet normal 0.3 0 0.9
outer loop
vertex -14 -475 27.6
vertex -64 -525 41.9
vertex -14 -525 25.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -475 27.6
vertex -14 -525 25.2
vertex 36 -475 26.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 36 -475 26.4
vertex -14 -525 25.2
vertex 36 -525 22.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 36 -475 26.4
vertex 36 -525 22.4
vertex 86 -475 28.9
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 86 -475 28.9
vertex 36 -525 22.4
vertex 86 -525 34.8
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 86 -475 28.9
vertex 86 -525 34.8
vertex 136 -475 36.7
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 136 -475 36.7
vertex 86 -525 34.8
vertex 136 -525 49.4
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 136 -475 36.7
vertex 136 -525 49.4
vertex 186 -475 33.4
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 186 -475 33.4
vertex 136 -525 49.4
vertex 186 -525 48.4
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 186 -475 33.4
vertex 186 -525 48.4
vertex 236 -475 39.2
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 236 -475 39.2
vertex 186 -525 48.4
vertex 236 -525 52.4
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 236 -475 39.2
vertex 236 -525 52.4
vertex 286 -475 44.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 286 -475 44.4
vertex 236 -525 52.4
vertex 286 -525 52.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 286 -475 44.4
vertex 286 -525 52.9
vertex 336 -475 41.7
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 336 -475 41.7
vertex 286 -525 52.9
vertex 336 -525 62.3
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex 336 -475 41.7
vertex 336 -525 62.3
vertex 386 -475 32.2
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex 386 -475 32.2
vertex 336 -525 62.3
vertex 386 -525 47.9
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 386 -475 32.2
vertex 386 -525 47.9
vertex 436 -475 29.6
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 436 -475 29.6
vertex 386 -525 47.9
vertex 436 -525 50.7
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 436 -475 29.6
vertex 436 -525 50.7
vertex 486 -475 43.7
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 486 -475 43.7
vertex 436 -525 50.7
vertex 486 -525 57.2
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 486 -475 43.7
vertex 486 -525 57.2
vertex 536 -475 67.4
endloop
endfacet
facet normal -0.5 0.3 0.8
outer loop
vertex 536 -475 67.4
vertex 486 -525 57.2
vertex 536 -525 87.5
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 536 -475 67.4
vertex 536 -525 87.5
vertex 586 -475 73.1
endloop
endfacet
facet normal -0.2 0.5 0.8
outer loop
vertex 586 -475 73.1
vertex 536 -525 87.5
vertex 586 -525 101.2
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex 586 -475 73.1
vertex 586 -525 101.2
vertex 636 -475 72.6
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex 636 -475 72.6
vertex 586 -525 101.2
vertex 636 -525 79.6
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex 636 -475 72.6
vertex 636 -525 79.6
vertex 686 -475 52.3
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex 686 -475 52.3
vertex 636 -525 79.6
vertex 686 -525 68.9
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 686 -475 52.3
vertex 686 -525 68.9
vertex 736 -475 49.8
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 736 -475 49.8
vertex 686 -525 68.9
vertex 736 -525 70.9
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 736 -475 49.8
vertex 736 -525 70.9
vertex 786 -475 67.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 786 -475 67.2
vertex 736 -525 70.9
vertex 786 -525 71.8
endloop
endfacet
facet normal -0.1 0.6 0.8
outer loop
vertex -714 -525 36.6
vertex -714 -575 78.9
vertex -664 -525 45
endloop
endfacet
facet normal -0.2 0.7 0.7
outer loop
vertex -664 -525 45
vertex -714 -575 78.9
vertex -664 -575 92
endloop
endfacet
facet normal -0.2 0.7 0.7
outer loop
vertex -664 -525 45
vertex -664 -575 92
vertex -614 -525 62.2
endloop
endfacet
facet normal -0.2 0.6 0.7
outer loop
vertex -614 -525 62.2
vertex -664 -575 92
vertex -614 -575 105.8
endloop
endfacet
facet normal -0.2 0.6 0.7
outer loop
vertex -614 -525 62.2
vertex -614 -575 105.8
vertex -564 -525 75.1
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex -564 -525 75.1
vertex -614 -575 105.8
vertex -564 -575 106.1
endloop
endfacet
facet normal -0.5 0.5 0.7
outer loop
vertex -564 -525 75.1
vertex -564 -575 106.1
vertex -514 -525 108.4
endloop
endfacet
facet normal 0.5 -0.6 0.6
outer loop
vertex -514 -525 108.4
vertex -564 -575 106.1
vertex -514 -575 62.2
endloop
endfacet
facet normal 0.4 -0.6 0.7
outer loop
vertex -514 -525 108.4
vertex -514 -575 62.2
vertex -464 -525 79.7
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex -464 -525 79.7
vertex -514 -575 62.2
vertex -464 -575 65.6
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -464 -525 79.7
vertex -464 -575 65.6
vertex -414 -525 64.3
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -414 -525 64.3
vertex -464 -575 65.6
vertex -414 -575 54.8
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -414 -525 64.3
vertex -414 -575 54.8
vertex -364 -525 72.2
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex -364 -525 72.2
vertex -414 -575 54.8
vertex -364 -575 75
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -364 -525 72.2
vertex -364 -575 75
vertex -314 -525 66.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -314 -525 66.4
vertex -364 -575 75
vertex -314 -575 74.5
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -314 -525 66.4
vertex -314 -575 74.5
vertex -264 -525 50.1
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -264 -525 50.1
vertex -314 -575 74.5
vertex -264 -575 49.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -264 -525 50.1
vertex -264 -575 49.5
vertex -214 -525 37.5
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -214 -525 37.5
vertex -264 -575 49.5
vertex -214 -575 46.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -214 -525 37.5
vertex -214 -575 46.4
vertex -164 -525 39.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -164 -525 39.6
vertex -214 -575 46.4
vertex -164 -575 42.7
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex -164 -525 39.6
vertex -164 -575 42.7
vertex -114 -525 59.1
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -114 -525 59.1
vertex -164 -575 42.7
vertex -114 -575 58.2
endloop
endfacet
facet normal 0.3 0 0.9
outer loop
vertex -114 -525 59.1
vertex -114 -575 58.2
vertex -64 -525 41.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -64 -525 41.9
vertex -114 -575 58.2
vertex -64 -575 47.9
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -64 -525 41.9
vertex -64 -575 47.9
vertex -14 -525 25.2
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -14 -525 25.2
vertex -64 -575 47.9
vertex -14 -575 28.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -14 -525 25.2
vertex -14 -575 28.1
vertex 36 -525 22.4
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 36 -525 22.4
vertex -14 -575 28.1
vertex 36 -575 36.7
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 36 -525 22.4
vertex 36 -575 36.7
vertex 86 -525 34.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 -525 34.8
vertex 36 -575 36.7
vertex 86 -575 37.6
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 86 -525 34.8
vertex 86 -575 37.6
vertex 136 -525 49.4
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 136 -525 49.4
vertex 86 -575 37.6
vertex 136 -575 48.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 136 -525 49.4
vertex 136 -575 48.5
vertex 186 -525 48.4
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 186 -525 48.4
vertex 136 -575 48.5
vertex 186 -575 51.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 186 -525 48.4
vertex 186 -575 51.7
vertex 236 -525 52.4
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 236 -525 52.4
vertex 186 -575 51.7
vertex 236 -575 69.9
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 236 -525 52.4
vertex 236 -575 69.9
vertex 286 -525 52.9
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 286 -525 52.9
vertex 236 -575 69.9
vertex 286 -575 72.3
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 286 -525 52.9
vertex 286 -575 72.3
vertex 336 -525 62.3
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 336 -525 62.3
vertex 286 -575 72.3
vertex 336 -575 78.8
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex 336 -525 62.3
vertex 336 -575 78.8
vertex 386 -525 47.9
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex 386 -525 47.9
vertex 336 -575 78.8
vertex 386 -575 69.3
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 386 -525 47.9
vertex 386 -575 69.3
vertex 436 -525 50.7
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 436 -525 50.7
vertex 386 -575 69.3
vertex 436 -575 71.5
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 436 -525 50.7
vertex 436 -575 71.5
vertex 486 -525 57.2
endloop
endfacet
facet normal -0.2 0.5 0.9
outer loop
vertex 486 -525 57.2
vertex 436 -575 71.5
vertex 486 -575 84.8
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 486 -525 57.2
vertex 486 -575 84.8
vertex 536 -525 87.5
endloop
endfacet
facet normal -0.4 0.4 0.8
outer loop
vertex 536 -525 87.5
vertex 486 -575 84.8
vertex 536 -575 112.6
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 536 -525 87.5
vertex 536 -575 112.6
vertex 586 -525 101.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 586 -525 101.2
vertex 536 -575 112.6
vertex 586 -575 103.7
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex 586 -525 101.2
vertex 586 -575 103.7
vertex 636 -525 79.6
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex 636 -525 79.6
vertex 586 -575 103.7
vertex 636 -575 85.8
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 636 -525 79.6
vertex 636 -575 85.8
vertex 686 -525 68.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 686 -525 68.9
vertex 636 -575 85.8
vertex 686 -575 80
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 686 -525 68.9
vertex 686 -575 80
vertex 736 -525 70.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 736 -525 70.9
vertex 686 -575 80
vertex 736 -575 76.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 736 -525 70.9
vertex 736 -575 76.3
vertex 786 -525 71.8
endloop
endfacet
facet normal -0.4 0.5 0.7
outer loop
vertex 786 -525 71.8
vertex 736 -575 76.3
vertex 786 -575 106
endloop
endfacet
facet normal -0.2 0.5 0.8
outer loop
vertex -714 -575 78.9
vertex -714 -625 112.3
vertex -664 -575 92
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex -664 -575 92
vertex -714 -625 112.3
vertex -664 -625 120.4
endloop
endfacet
facet normal -0.2 0.5 0.8
outer loop
vertex -664 -575 92
vertex -664 -625 120.4
vertex -614 -575 105.8
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -614 -575 105.8
vertex -664 -625 120.4
vertex -614 -625 115.8
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -614 -575 105.8
vertex -614 -625 115.8
vertex -564 -575 106.1
endloop
endfacet
facet normal 0.6 -0.4 0.7
outer loop
vertex -564 -575 106.1
vertex -614 -625 115.8
vertex -564 -625 75.4
endloop
endfacet
facet normal 0.6 -0.4 0.7
outer loop
vertex -564 -575 106.1
vertex -564 -625 75.4
vertex -514 -575 62.2
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -514 -575 62.2
vertex -564 -625 75.4
vertex -514 -625 61.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -514 -575 62.2
vertex -514 -625 61.7
vertex -464 -575 65.6
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -464 -575 65.6
vertex -514 -625 61.7
vertex -464 -625 49.8
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -464 -575 65.6
vertex -464 -625 49.8
vertex -414 -575 54.8
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -414 -575 54.8
vertex -464 -625 49.8
vertex -414 -625 61.4
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex -414 -575 54.8
vertex -414 -625 61.4
vertex -364 -575 75
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -364 -575 75
vertex -414 -625 61.4
vertex -364 -625 63.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -364 -575 75
vertex -364 -625 63.4
vertex -314 -575 74.5
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex -314 -575 74.5
vertex -364 -625 63.4
vertex -314 -625 86.2
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -314 -575 74.5
vertex -314 -625 86.2
vertex -264 -575 49.5
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -264 -575 49.5
vertex -314 -625 86.2
vertex -264 -625 66.1
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -264 -575 49.5
vertex -264 -625 66.1
vertex -214 -575 46.4
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -214 -575 46.4
vertex -264 -625 66.1
vertex -214 -625 51.7
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -214 -575 46.4
vertex -214 -625 51.7
vertex -164 -575 42.7
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -164 -575 42.7
vertex -214 -625 51.7
vertex -164 -625 59.6
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex -164 -575 42.7
vertex -164 -625 59.6
vertex -114 -575 58.2
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -114 -575 58.2
vertex -164 -625 59.6
vertex -114 -625 50.3
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -114 -575 58.2
vertex -114 -625 50.3
vertex -64 -575 47.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -64 -575 47.9
vertex -114 -625 50.3
vertex -64 -625 44.4
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -64 -575 47.9
vertex -64 -625 44.4
vertex -14 -575 28.1
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex -14 -575 28.1
vertex -64 -625 44.4
vertex -14 -625 46.4
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex -14 -575 28.1
vertex -14 -625 46.4
vertex 36 -575 36.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -575 36.7
vertex -14 -625 46.4
vertex 36 -625 44.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -575 36.7
vertex 36 -625 44.3
vertex 86 -575 37.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 86 -575 37.6
vertex 36 -625 44.3
vertex 86 -625 36.6
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 86 -575 37.6
vertex 86 -625 36.6
vertex 136 -575 48.5
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 136 -575 48.5
vertex 86 -625 36.6
vertex 136 -625 54.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 136 -575 48.5
vertex 136 -625 54.9
vertex 186 -575 51.7
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 186 -575 51.7
vertex 136 -625 54.9
vertex 186 -625 61.5
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 186 -575 51.7
vertex 186 -625 61.5
vertex 236 -575 69.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 236 -575 69.9
vertex 186 -625 61.5
vertex 236 -625 72.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 236 -575 69.9
vertex 236 -625 72.2
vertex 286 -575 72.3
endloop
endfacet
facet normal -0.4 0.4 0.9
outer loop
vertex 286 -575 72.3
vertex 236 -625 72.2
vertex 286 -625 93.6
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 286 -575 72.3
vertex 286 -625 93.6
vertex 336 -575 78.8
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 336 -575 78.8
vertex 286 -625 93.6
vertex 336 -625 81.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 336 -575 78.8
vertex 336 -625 81.5
vertex 386 -575 69.3
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 386 -575 69.3
vertex 336 -625 81.5
vertex 386 -625 88.3
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 386 -575 69.3
vertex 386 -625 88.3
vertex 436 -575 71.5
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 436 -575 71.5
vertex 386 -625 88.3
vertex 436 -625 95.6
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 436 -575 71.5
vertex 436 -625 95.6
vertex 486 -575 84.8
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 486 -575 84.8
vertex 436 -625 95.6
vertex 486 -625 99.4
endloop
endfacet
facet normal -0.5 0.2 0.8
outer loop
vertex 486 -575 84.8
vertex 486 -625 99.4
vertex 536 -575 112.6
endloop
endfacet
facet normal -0.5 0.3 0.8
outer loop
vertex 536 -575 112.6
vertex 486 -625 99.4
vertex 536 -625 127.8
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex 536 -575 112.6
vertex 536 -625 127.8
vertex 586 -575 103.7
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex 586 -575 103.7
vertex 536 -625 127.8
vertex 586 -625 113
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex 586 -575 103.7
vertex 586 -625 113
vertex 636 -575 85.8
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex 636 -575 85.8
vertex 586 -625 113
vertex 636 -625 114.6
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex 636 -575 85.8
vertex 636 -625 114.6
vertex 686 -575 80
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex 686 -575 80
vertex 636 -625 114.6
vertex 686 -625 99.2
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 686 -575 80
vertex 686 -625 99.2
vertex 736 -575 76.3
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex 736 -575 76.3
vertex 686 -625 99.2
vertex 736 -625 75.4
endloop
endfacet
facet normal -0.5 0 0.9
outer loop
vertex 736 -575 76.3
vertex 736 -625 75.4
vertex 786 -575 106
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 786 -575 106
vertex 736 -625 75.4
vertex 786 -625 84
endloop
endfacet
facet normal -0.1 0.8 0.5
outer loop
vertex -714 -625 112.3
vertex -714 -675 191.8
vertex -664 -625 120.4
endloop
endfacet
facet normal 0.8 0 0.6
outer loop
vertex -664 -625 120.4
vertex -714 -675 191.8
vertex -664 -675 122.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -664 -625 120.4
vertex -664 -675 122.8
vertex -614 -625 115.8
endloop
endfacet
facet normal 0.6 -0.5 0.6
outer loop
vertex -614 -625 115.8
vertex -664 -675 122.8
vertex -614 -675 72.2
endloop
endfacet
facet normal 0.5 -0.6 0.6
outer loop
vertex -614 -625 115.8
vertex -614 -675 72.2
vertex -564 -625 75.4
endloop
endfacet
facet normal 0.3 -0.4 0.9
outer loop
vertex -564 -625 75.4
vertex -614 -675 72.2
vertex -564 -675 53.4
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -564 -625 75.4
vertex -564 -675 53.4
vertex -514 -625 61.7
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -514 -625 61.7
vertex -564 -675 53.4
vertex -514 -675 63.8
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -514 -625 61.7
vertex -514 -675 63.8
vertex -464 -625 49.8
endloop
endfacet
facet normal -0.2 0.5 0.9
outer loop
vertex -464 -625 49.8
vertex -514 -675 63.8
vertex -464 -675 76
endloop
endfacet
facet normal -0.2 0.5 0.9
outer loop
vertex -464 -625 49.8
vertex -464 -675 76
vertex -414 -625 61.4
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -414 -625 61.4
vertex -464 -675 76
vertex -414 -675 61.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -414 -625 61.4
vertex -414 -675 61.1
vertex -364 -625 63.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -364 -625 63.4
vertex -414 -675 61.1
vertex -364 -675 60.8
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex -364 -625 63.4
vertex -364 -675 60.8
vertex -314 -625 86.2
endloop
endfacet
facet normal -0.5 0.1 0.8
outer loop
vertex -314 -625 86.2
vertex -364 -675 60.8
vertex -314 -675 91.6
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -314 -625 86.2
vertex -314 -675 91.6
vertex -264 -625 66.1
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -264 -625 66.1
vertex -314 -675 91.6
vertex -264 -675 86.9
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -264 -625 66.1
vertex -264 -675 86.9
vertex -214 -625 51.7
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -214 -625 51.7
vertex -264 -675 86.9
vertex -214 -675 62.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex -214 -625 51.7
vertex -214 -675 62.3
vertex -164 -625 59.6
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex -164 -625 59.6
vertex -214 -675 62.3
vertex -164 -675 79.6
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -164 -625 59.6
vertex -164 -675 79.6
vertex -114 -625 50.3
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -114 -625 50.3
vertex -164 -675 79.6
vertex -114 -675 56.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -114 -625 50.3
vertex -114 -675 56.6
vertex -64 -625 44.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -64 -625 44.4
vertex -114 -675 56.6
vertex -64 -675 44.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -64 -625 44.4
vertex -64 -675 44.5
vertex -14 -625 46.4
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -14 -625 46.4
vertex -64 -675 44.5
vertex -14 -675 48.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -14 -625 46.4
vertex -14 -675 48.9
vertex 36 -625 44.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 36 -625 44.3
vertex -14 -675 48.9
vertex 36 -675 45.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 36 -625 44.3
vertex 36 -675 45.2
vertex 86 -625 36.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 86 -625 36.6
vertex 36 -675 45.2
vertex 86 -675 42.7
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 86 -625 36.6
vertex 86 -675 42.7
vertex 136 -625 54.9
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 136 -625 54.9
vertex 86 -675 42.7
vertex 136 -675 59.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 136 -625 54.9
vertex 136 -675 59.9
vertex 186 -625 61.5
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 186 -625 61.5
vertex 136 -675 59.9
vertex 186 -675 75.3
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 186 -625 61.5
vertex 186 -675 75.3
vertex 236 -625 72.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 236 -625 72.2
vertex 186 -675 75.3
vertex 236 -675 72.6
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 236 -625 72.2
vertex 236 -675 72.6
vertex 286 -625 93.6
endloop
endfacet
facet normal -0.5 0.2 0.8
outer loop
vertex 286 -625 93.6
vertex 236 -675 72.6
vertex 286 -675 103.3
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex 286 -625 93.6
vertex 286 -675 103.3
vertex 336 -625 81.5
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex 336 -625 81.5
vertex 286 -675 103.3
vertex 336 -675 86.4
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 336 -625 81.5
vertex 336 -675 86.4
vertex 386 -625 88.3
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 386 -625 88.3
vertex 336 -675 86.4
vertex 386 -675 77
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 386 -625 88.3
vertex 386 -675 77
vertex 436 -625 95.6
endloop
endfacet
facet normal -0.3 -0.1 1
outer loop
vertex 436 -625 95.6
vertex 386 -675 77
vertex 436 -675 92.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 436 -625 95.6
vertex 436 -675 92.8
vertex 486 -625 99.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 486 -625 99.4
vertex 436 -675 92.8
vertex 486 -675 91
endloop
endfacet
facet normal -0.5 -0.1 0.9
outer loop
vertex 486 -625 99.4
vertex 486 -675 91
vertex 536 -625 127.8
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex 536 -625 127.8
vertex 486 -675 91
vertex 536 -675 97.9
endloop
endfacet
facet normal 0.2 -0.5 0.8
outer loop
vertex 536 -625 127.8
vertex 536 -675 97.9
vertex 586 -625 113
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 586 -625 113
vertex 536 -675 97.9
vertex 586 -675 118.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 586 -625 113
vertex 586 -675 118.5
vertex 636 -625 114.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 636 -625 114.6
vertex 586 -675 118.5
vertex 636 -675 117.6
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex 636 -625 114.6
vertex 636 -675 117.6
vertex 686 -625 99.2
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex 686 -625 99.2
vertex 636 -675 117.6
vertex 686 -675 112.3
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex 686 -625 99.2
vertex 686 -675 112.3
vertex 736 -625 75.4
endloop
endfacet
facet normal -0.3 0.7 0.6
outer loop
vertex 736 -625 75.4
vertex 686 -675 112.3
vertex 736 -675 135.8
endloop
endfacet
facet normal -0.1 0.8 0.6
outer loop
vertex 736 -625 75.4
vertex 736 -675 135.8
vertex 786 -625 84
endloop
endfacet
facet normal 0.4 0.5 0.8
outer loop
vertex 786 -625 84
vertex 736 -675 135.8
vertex 786 -675 112.8
endloop
endfacet
facet normal 0.7 -0.5 0.5
outer loop
vertex -714 -675 191.8
vertex -714 -725 139.1
vertex -664 -675 122.8
endloop
endfacet
facet normal 0.6 -0.4 0.7
outer loop
vertex -664 -675 122.8
vertex -714 -725 139.1
vertex -664 -725 95.7
endloop
endfacet
facet normal 0.7 -0.4 0.7
outer loop
vertex -664 -675 122.8
vertex -664 -725 95.7
vertex -614 -675 72.2
endloop
endfacet
facet normal 0.5 -0.1 0.8
outer loop
vertex -614 -675 72.2
vertex -664 -725 95.7
vertex -614 -725 65.2
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -614 -675 72.2
vertex -614 -725 65.2
vertex -564 -675 53.4
endloop
endfacet
facet normal -0.4 0.5 0.7
outer loop
vertex -564 -675 53.4
vertex -614 -725 65.2
vertex -564 -725 90
endloop
endfacet
facet normal -0.2 0.6 0.8
outer loop
vertex -564 -675 53.4
vertex -564 -725 90
vertex -514 -675 63.8
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -514 -675 63.8
vertex -564 -725 90
vertex -514 -725 85.1
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex -514 -675 63.8
vertex -514 -725 85.1
vertex -464 -675 76
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -464 -675 76
vertex -514 -725 85.1
vertex -464 -725 84.6
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -464 -675 76
vertex -464 -725 84.6
vertex -414 -675 61.1
endloop
endfacet
facet normal 0.6 -0.2 0.8
outer loop
vertex -414 -675 61.1
vertex -464 -725 84.6
vertex -414 -725 48.7
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -414 -675 61.1
vertex -414 -725 48.7
vertex -364 -675 60.8
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex -364 -675 60.8
vertex -414 -725 48.7
vertex -364 -725 70.5
endloop
endfacet
facet normal -0.5 0.2 0.8
outer loop
vertex -364 -675 60.8
vertex -364 -725 70.5
vertex -314 -675 91.6
endloop
endfacet
facet normal -0.7 0.4 0.7
outer loop
vertex -314 -675 91.6
vertex -364 -725 70.5
vertex -314 -725 120.3
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -314 -675 91.6
vertex -314 -725 120.3
vertex -264 -675 86.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -264 -675 86.9
vertex -314 -725 120.3
vertex -264 -725 103.6
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -264 -675 86.9
vertex -264 -725 103.6
vertex -214 -675 62.3
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -214 -675 62.3
vertex -264 -725 103.6
vertex -214 -725 80
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex -214 -675 62.3
vertex -214 -725 80
vertex -164 -675 79.6
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex -164 -675 79.6
vertex -214 -725 80
vertex -164 -725 94
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -164 -675 79.6
vertex -164 -725 94
vertex -114 -675 56.6
endloop
endfacet
facet normal 0.6 0 0.8
outer loop
vertex -114 -675 56.6
vertex -164 -725 94
vertex -114 -725 56.3
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -114 -675 56.6
vertex -114 -725 56.3
vertex -64 -675 44.5
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -64 -675 44.5
vertex -114 -725 56.3
vertex -64 -725 42
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -64 -675 44.5
vertex -64 -725 42
vertex -14 -675 48.9
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -14 -675 48.9
vertex -64 -725 42
vertex -14 -725 47.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -14 -675 48.9
vertex -14 -725 47.9
vertex 36 -675 45.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -675 45.2
vertex -14 -725 47.9
vertex 36 -725 48.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -675 45.2
vertex 36 -725 48.5
vertex 86 -675 42.7
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 86 -675 42.7
vertex 36 -725 48.5
vertex 86 -725 53.5
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 86 -675 42.7
vertex 86 -725 53.5
vertex 136 -675 59.9
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 136 -675 59.9
vertex 86 -725 53.5
vertex 136 -725 65.7
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 136 -675 59.9
vertex 136 -725 65.7
vertex 186 -675 75.3
endloop
endfacet
facet normal -0.5 0.3 0.8
outer loop
vertex 186 -675 75.3
vertex 136 -725 65.7
vertex 186 -725 96.3
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 186 -675 75.3
vertex 186 -725 96.3
vertex 236 -675 72.6
endloop
endfacet
facet normal -0.2 0.5 0.8
outer loop
vertex 236 -675 72.6
vertex 186 -725 96.3
vertex 236 -725 105.7
endloop
endfacet
facet normal -0.5 0.5 0.7
outer loop
vertex 236 -675 72.6
vertex 236 -725 105.7
vertex 286 -675 103.3
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 286 -675 103.3
vertex 236 -725 105.7
vertex 286 -725 123.3
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex 286 -675 103.3
vertex 286 -725 123.3
vertex 336 -675 86.4
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex 336 -675 86.4
vertex 286 -725 123.3
vertex 336 -725 99
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex 336 -675 86.4
vertex 336 -725 99
vertex 386 -675 77
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex 386 -675 77
vertex 336 -725 99
vertex 386 -725 103.4
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 386 -675 77
vertex 386 -725 103.4
vertex 436 -675 92.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 436 -675 92.8
vertex 386 -725 103.4
vertex 436 -725 96.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 436 -675 92.8
vertex 436 -725 96.6
vertex 486 -675 91
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 486 -675 91
vertex 436 -725 96.6
vertex 486 -725 86.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 486 -675 91
vertex 486 -725 86.8
vertex 536 -675 97.9
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 536 -675 97.9
vertex 486 -725 86.8
vertex 536 -725 101.7
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 536 -675 97.9
vertex 536 -725 101.7
vertex 586 -675 118.5
endloop
endfacet
facet normal -0.3 0 0.9
outer loop
vertex 586 -675 118.5
vertex 536 -725 101.7
vertex 586 -725 119.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 586 -675 118.5
vertex 586 -725 119.1
vertex 636 -675 117.6
endloop
endfacet
facet normal -0.4 0.4 0.8
outer loop
vertex 636 -675 117.6
vertex 586 -725 119.1
vertex 636 -725 141.7
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 636 -675 117.6
vertex 636 -725 141.7
vertex 686 -675 112.3
endloop
endfacet
facet normal 0.6 -0.2 0.8
outer loop
vertex 686 -675 112.3
vertex 636 -725 141.7
vertex 686 -725 101.7
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 686 -675 112.3
vertex 686 -725 101.7
vertex 736 -675 135.8
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex 736 -675 135.8
vertex 686 -725 101.7
vertex 736 -725 92.9
endloop
endfacet
facet normal 0.3 -0.6 0.7
outer loop
vertex 736 -675 135.8
vertex 736 -725 92.9
vertex 786 -675 112.8
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 786 -675 112.8
vertex 736 -725 92.9
vertex 786 -725 113.1
endloop
endfacet
facet normal 0.5 -0.6 0.6
outer loop
vertex -714 -725 139.1
vertex -714 -775 87.6
vertex -664 -725 95.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -664 -725 95.7
vertex -714 -775 87.6
vertex -664 -775 90.5
endloop
endfacet
facet normal 0.5 -0.1 0.8
outer loop
vertex -664 -725 95.7
vertex -664 -775 90.5
vertex -614 -725 65.2
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -614 -725 65.2
vertex -664 -775 90.5
vertex -614 -775 76.6
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex -614 -725 65.2
vertex -614 -775 76.6
vertex -564 -725 90
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -564 -725 90
vertex -614 -775 76.6
vertex -564 -775 82.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -564 -725 90
vertex -564 -775 82.4
vertex -514 -725 85.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -514 -725 85.1
vertex -564 -775 82.4
vertex -514 -775 78.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -514 -725 85.1
vertex -514 -775 78.9
vertex -464 -725 84.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -464 -725 84.6
vertex -514 -775 78.9
vertex -464 -775 84.1
endloop
endfacet
facet normal 0.6 0 0.8
outer loop
vertex -464 -725 84.6
vertex -464 -775 84.1
vertex -414 -725 48.7
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -414 -725 48.7
vertex -464 -775 84.1
vertex -414 -775 67.8
endloop
endfacet
facet normal -0.4 0.3 0.9
outer loop
vertex -414 -725 48.7
vertex -414 -775 67.8
vertex -364 -725 70.5
endloop
endfacet
facet normal -0.5 0.5 0.7
outer loop
vertex -364 -725 70.5
vertex -414 -775 67.8
vertex -364 -775 102.5
endloop
endfacet
facet normal -0.6 0.4 0.6
outer loop
vertex -364 -725 70.5
vertex -364 -775 102.5
vertex -314 -725 120.3
endloop
endfacet
facet normal -0.6 0.4 0.7
outer loop
vertex -314 -725 120.3
vertex -364 -775 102.5
vertex -314 -775 151
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex -314 -725 120.3
vertex -314 -775 151
vertex -264 -725 103.6
endloop
endfacet
facet normal 0.7 -0.1 0.7
outer loop
vertex -264 -725 103.6
vertex -314 -775 151
vertex -264 -775 99.3
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex -264 -725 103.6
vertex -264 -775 99.3
vertex -214 -725 80
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -214 -725 80
vertex -264 -775 99.3
vertex -214 -775 95.9
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex -214 -725 80
vertex -214 -775 95.9
vertex -164 -725 94
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex -164 -725 94
vertex -214 -775 95.9
vertex -164 -775 111.2
endloop
endfacet
facet normal 0.6 0.3 0.8
outer loop
vertex -164 -725 94
vertex -164 -775 111.2
vertex -114 -725 56.3
endloop
endfacet
facet normal 0.7 0.1 0.7
outer loop
vertex -114 -725 56.3
vertex -164 -775 111.2
vertex -114 -775 61.3
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -114 -725 56.3
vertex -114 -775 61.3
vertex -64 -725 42
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -64 -725 42
vertex -114 -775 61.3
vertex -64 -775 63.4
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -64 -725 42
vertex -64 -775 63.4
vertex -14 -725 47.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -14 -725 47.9
vertex -64 -775 63.4
vertex -14 -775 52.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -14 -725 47.9
vertex -14 -775 52.4
vertex 36 -725 48.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 36 -725 48.5
vertex -14 -775 52.4
vertex 36 -775 52.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 36 -725 48.5
vertex 36 -775 52.5
vertex 86 -725 53.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 86 -725 53.5
vertex 36 -775 52.5
vertex 86 -775 59.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 86 -725 53.5
vertex 86 -775 59.7
vertex 136 -725 65.7
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 136 -725 65.7
vertex 86 -775 59.7
vertex 136 -775 74
endloop
endfacet
facet normal -0.5 0.1 0.8
outer loop
vertex 136 -725 65.7
vertex 136 -775 74
vertex 186 -725 96.3
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 186 -725 96.3
vertex 136 -775 74
vertex 186 -775 89.7
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 186 -725 96.3
vertex 186 -775 89.7
vertex 236 -725 105.7
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 236 -725 105.7
vertex 186 -775 89.7
vertex 236 -775 86.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 236 -725 105.7
vertex 236 -775 86.9
vertex 286 -725 123.3
endloop
endfacet
facet normal -0.5 -0.2 0.9
outer loop
vertex 286 -725 123.3
vertex 236 -775 86.9
vertex 286 -775 113.3
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex 286 -725 123.3
vertex 286 -775 113.3
vertex 336 -725 99
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 336 -725 99
vertex 286 -775 113.3
vertex 336 -775 113.5
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 336 -725 99
vertex 336 -775 113.5
vertex 386 -725 103.4
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 386 -725 103.4
vertex 336 -775 113.5
vertex 386 -775 120.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex 386 -725 103.4
vertex 386 -775 120.6
vertex 436 -725 96.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex 436 -725 96.6
vertex 386 -775 120.6
vertex 436 -775 114.4
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex 436 -725 96.6
vertex 436 -775 114.4
vertex 486 -725 86.8
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 486 -725 86.8
vertex 436 -775 114.4
vertex 486 -775 111
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 486 -725 86.8
vertex 486 -775 111
vertex 536 -725 101.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 536 -725 101.7
vertex 486 -775 111
vertex 536 -775 111.6
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 536 -725 101.7
vertex 536 -775 111.6
vertex 586 -725 119.1
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 586 -725 119.1
vertex 536 -775 111.6
vertex 586 -775 142.5
endloop
endfacet
facet normal -0.4 0.4 0.8
outer loop
vertex 586 -725 119.1
vertex 586 -775 142.5
vertex 636 -725 141.7
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 636 -725 141.7
vertex 586 -775 142.5
vertex 636 -775 150.1
endloop
endfacet
facet normal 0.6 0.1 0.8
outer loop
vertex 636 -725 141.7
vertex 636 -775 150.1
vertex 686 -725 101.7
endloop
endfacet
facet normal 0.6 0.1 0.8
outer loop
vertex 686 -725 101.7
vertex 636 -775 150.1
vertex 686 -775 109.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 686 -725 101.7
vertex 686 -775 109.1
vertex 736 -725 92.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 736 -725 92.9
vertex 686 -775 109.1
vertex 736 -775 103.9
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 736 -725 92.9
vertex 736 -775 103.9
vertex 786 -725 113.1
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex 786 -725 113.1
vertex 736 -775 103.9
vertex 786 -775 85.2
endloop
endfacet
endsolid notme
```
<!-- 3D-PREVIEW:END -->

Full detail: [the mansion with the valley and mountains](map/out/mansion-valley.stl) (2.4 km around it, opens in GitHub's 3D viewer).

For colours, the third-person walk and floor cut-aways, open `map/map-3d.html` (see "Quick look at the map").

## Docs
| File | What it is |
|------|------------|
| [docs/notme.md](docs/notme.md) | **Start here:** the whole game in one short, plain guide. |
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | **The design doc.** Every part of the game in its own section. Update it when ideas change. |
| [docs/BUILD-PLAN.md](docs/BUILD-PLAN.md) | Build order in phases. Every task has an ID and the design sections to read. |
| [docs/SETUP.md](docs/SETUP.md) | What to install and turn on. |
| [docs/ASSETS.md](docs/ASSETS.md) | Where assets come from, and a licence log. |

## Folders
| Folder | What goes there |
|--------|-----------------|
| `map/` | The mansion map: `map-data.js` (source), plans, 3D view, build and guide (`map/README.md`). Run `node map/build.js` after any change. |
| `map/out/` | Built files: `mansion.glb` (mansion and grounds, box UVs, hinged doors), `valley.glb` (mountains), `mansion-valley.stl` (GitHub shows it in 3D), `plan-*.png` (plans). `inspiration/` holds the reference images. |
| `map/tests/` | Map tests: `walk.js` (layout rules + walk routes), `sightlines.js`. Run after every map change. |
| `map/ue5/` | `build_mansion.py` (builds the greybox in Unreal), `layout.json`, and the valley heightmap. |
| `map/reference/` | The blueprint cut into one picture per floor. |
| `unreal/` | The Unreal project (`NotMe.uproject`). Created in Phase 0. |
| `assets-src/` | Source files for art: Blender files, raw textures. Not imported into the game directly. |
| `tools/` | Helper scripts. |

## Quick look at the map
```
cd map && python3 -m http.server 8765
```
Then open http://127.0.0.1:8765/map-2d.html (plans) or `map-3d.html` (3D, with a third-person walk).

## Targets
- MacBooks with M4 or newer.
- 60 fps or more on every M4 Mac; 120 fps on M4 Pro/Max.
- Game size under 15 GB.
