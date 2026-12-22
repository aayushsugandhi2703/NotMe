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
vertex 28 5.5 10.5
vertex 68 -56 10.5
vertex 68 5.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 5.5 10.5
vertex 28 -56 10.5
vertex 68 -56 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 5.5 2
vertex 28 -56 10.5
vertex 28 5.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 5.5 2
vertex 28 -56 2
vertex 28 -56 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 5.5 2
vertex 68 -56 10.5
vertex 68 -56 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 5.5 2
vertex 68 5.5 10.5
vertex 68 -56 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 5.5 2
vertex 68 5.5 10.5
vertex 68 5.5 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 5.5 2
vertex 28 5.5 10.5
vertex 68 5.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -56 2
vertex 68 -56 10.5
vertex 28 -56 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -56 2
vertex 68 -56 2
vertex 68 -56 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -0.5 10.5
vertex 28 -25.5 10.5
vertex 28 -0.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -0.5 10.5
vertex 0 -25.5 10.5
vertex 28 -25.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -0.5 0
vertex 0 -25.5 10.5
vertex 0 -0.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -0.5 0
vertex 0 -25.5 0
vertex 0 -25.5 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -0.5 0
vertex 28 -25.5 10.5
vertex 28 -25.5 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -0.5 0
vertex 28 -0.5 10.5
vertex 28 -25.5 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -0.5 0
vertex 28 -0.5 10.5
vertex 28 -0.5 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -0.5 0
vertex 0 -0.5 10.5
vertex 28 -0.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -25.5 0
vertex 28 -25.5 10.5
vertex 0 -25.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -25.5 0
vertex 28 -25.5 0
vertex 28 -25.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -25.5 10.5
vertex 28 -30.5 10.5
vertex 28 -25.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -25.5 10.5
vertex 0 -30.5 10.5
vertex 28 -30.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -25.5 2
vertex 0 -30.5 10.5
vertex 0 -25.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -25.5 2
vertex 0 -30.5 2
vertex 0 -30.5 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -25.5 2
vertex 28 -30.5 10.5
vertex 28 -30.5 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -25.5 2
vertex 28 -25.5 10.5
vertex 28 -30.5 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -25.5 2
vertex 28 -25.5 10.5
vertex 28 -25.5 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -25.5 2
vertex 0 -25.5 10.5
vertex 28 -25.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -30.5 2
vertex 28 -30.5 10.5
vertex 0 -30.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -30.5 2
vertex 28 -30.5 2
vertex 28 -30.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -30.5 10.5
vertex 28 -55.5 10.5
vertex 28 -30.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -30.5 10.5
vertex 0 -55.5 10.5
vertex 28 -55.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -30.5 2
vertex 0 -55.5 10.5
vertex 0 -30.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -30.5 2
vertex 0 -55.5 2
vertex 0 -55.5 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -30.5 2
vertex 28 -55.5 10.5
vertex 28 -55.5 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -30.5 2
vertex 28 -30.5 10.5
vertex 28 -55.5 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -30.5 2
vertex 28 -30.5 10.5
vertex 28 -30.5 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -30.5 2
vertex 0 -30.5 10.5
vertex 28 -30.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -55.5 2
vertex 28 -55.5 10.5
vertex 0 -55.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -55.5 2
vertex 28 -55.5 2
vertex 28 -55.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -0.5 10.5
vertex 96 -25.5 10.5
vertex 96 -0.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -0.5 10.5
vertex 68 -25.5 10.5
vertex 96 -25.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -0.5 2
vertex 68 -25.5 10.5
vertex 68 -0.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -0.5 2
vertex 68 -25.5 2
vertex 68 -25.5 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -0.5 2
vertex 96 -25.5 10.5
vertex 96 -25.5 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -0.5 2
vertex 96 -0.5 10.5
vertex 96 -25.5 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -0.5 2
vertex 96 -0.5 10.5
vertex 96 -0.5 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -0.5 2
vertex 68 -0.5 10.5
vertex 96 -0.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -25.5 2
vertex 96 -25.5 10.5
vertex 68 -25.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -25.5 2
vertex 96 -25.5 2
vertex 96 -25.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -25.5 10.5
vertex 96 -30.5 10.5
vertex 96 -25.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -25.5 10.5
vertex 68 -30.5 10.5
vertex 96 -30.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -25.5 2
vertex 68 -30.5 10.5
vertex 68 -25.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -25.5 2
vertex 68 -30.5 2
vertex 68 -30.5 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -25.5 2
vertex 96 -30.5 10.5
vertex 96 -30.5 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -25.5 2
vertex 96 -25.5 10.5
vertex 96 -30.5 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -25.5 2
vertex 96 -25.5 10.5
vertex 96 -25.5 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -25.5 2
vertex 68 -25.5 10.5
vertex 96 -25.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -30.5 2
vertex 96 -30.5 10.5
vertex 68 -30.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -30.5 2
vertex 96 -30.5 2
vertex 96 -30.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -30.5 10.5
vertex 96 -55.5 10.5
vertex 96 -30.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -30.5 10.5
vertex 68 -55.5 10.5
vertex 96 -55.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -30.5 2
vertex 68 -55.5 10.5
vertex 68 -30.5 10.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -30.5 2
vertex 68 -55.5 2
vertex 68 -55.5 10.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -30.5 2
vertex 96 -55.5 10.5
vertex 96 -55.5 2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -30.5 2
vertex 96 -30.5 10.5
vertex 96 -55.5 10.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -30.5 2
vertex 96 -30.5 10.5
vertex 96 -30.5 2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -30.5 2
vertex 68 -30.5 10.5
vertex 96 -30.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -55.5 2
vertex 96 -55.5 10.5
vertex 68 -55.5 10.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -55.5 2
vertex 96 -55.5 2
vertex 96 -55.5 10.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41 -56 7
vertex 55 -69 7
vertex 55 -56 7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41 -56 7
vertex 41 -69 7
vertex 55 -69 7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 41 -56 1.2
vertex 41 -69 7
vertex 41 -56 7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 41 -56 1.2
vertex 41 -69 1.2
vertex 41 -69 7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 55 -56 1.2
vertex 55 -69 7
vertex 55 -69 1.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 55 -56 1.2
vertex 55 -56 7
vertex 55 -69 7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 41 -56 1.2
vertex 55 -56 7
vertex 55 -56 1.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 41 -56 1.2
vertex 41 -56 7
vertex 55 -56 7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 41 -69 1.2
vertex 55 -69 7
vertex 41 -69 7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 41 -69 1.2
vertex 55 -69 1.2
vertex 55 -69 7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 5.5 18.5
vertex 68 -56 18.5
vertex 68 5.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 5.5 18.5
vertex 28 -56 18.5
vertex 68 -56 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 5.5 11
vertex 28 -56 18.5
vertex 28 5.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 5.5 11
vertex 28 -56 11
vertex 28 -56 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 5.5 11
vertex 68 -56 18.5
vertex 68 -56 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 5.5 11
vertex 68 5.5 18.5
vertex 68 -56 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 5.5 11
vertex 68 5.5 18.5
vertex 68 5.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 5.5 11
vertex 28 5.5 18.5
vertex 68 5.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -56 11
vertex 68 -56 18.5
vertex 28 -56 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -56 11
vertex 68 -56 11
vertex 68 -56 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 39 -44 18.5
vertex 57 -56 18.5
vertex 57 -44 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 39 -44 18.5
vertex 39 -56 18.5
vertex 57 -56 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 39 -44 11
vertex 39 -56 18.5
vertex 39 -44 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 39 -44 11
vertex 39 -56 11
vertex 39 -56 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 57 -44 11
vertex 57 -56 18.5
vertex 57 -56 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 57 -44 11
vertex 57 -44 18.5
vertex 57 -56 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39 -44 11
vertex 57 -44 18.5
vertex 57 -44 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39 -44 11
vertex 39 -44 18.5
vertex 57 -44 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 39 -56 11
vertex 57 -56 18.5
vertex 39 -56 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 39 -56 11
vertex 57 -56 11
vertex 57 -56 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.5 -4.1 18.5
vertex 28 -25.5 18.5
vertex 28 -4.1 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.5 -4.1 18.5
vertex 3.5 -25.5 18.5
vertex 28 -25.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.5 -4.1 11
vertex 3.5 -25.5 18.5
vertex 3.5 -4.1 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.5 -4.1 11
vertex 3.5 -25.5 11
vertex 3.5 -25.5 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -4.1 11
vertex 28 -25.5 18.5
vertex 28 -25.5 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -4.1 11
vertex 28 -4.1 18.5
vertex 28 -25.5 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.5 -4.1 11
vertex 28 -4.1 18.5
vertex 28 -4.1 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.5 -4.1 11
vertex 3.5 -4.1 18.5
vertex 28 -4.1 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.5 -25.5 11
vertex 28 -25.5 18.5
vertex 3.5 -25.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.5 -25.5 11
vertex 28 -25.5 11
vertex 28 -25.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.8 -10 18.5
vertex 24.8 -22 18.5
vertex 24.8 -10 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.8 -10 18.5
vertex 6.8 -22 18.5
vertex 24.8 -22 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.8 -10 9.1
vertex 6.8 -22 18.5
vertex 6.8 -10 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.8 -10 9.1
vertex 6.8 -22 9.1
vertex 6.8 -22 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 24.8 -10 9.1
vertex 24.8 -22 18.5
vertex 24.8 -22 9.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 24.8 -10 9.1
vertex 24.8 -10 18.5
vertex 24.8 -22 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.8 -10 9.1
vertex 24.8 -10 18.5
vertex 24.8 -10 9.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.8 -10 9.1
vertex 6.8 -10 18.5
vertex 24.8 -10 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.8 -22 9.1
vertex 24.8 -22 18.5
vertex 6.8 -22 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.8 -22 9.1
vertex 24.8 -22 9.1
vertex 24.8 -22 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.5 -25.5 18.5
vertex 28 -30.5 18.5
vertex 28 -25.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.5 -25.5 18.5
vertex 3.5 -30.5 18.5
vertex 28 -30.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.5 -25.5 11
vertex 3.5 -30.5 18.5
vertex 3.5 -25.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.5 -25.5 11
vertex 3.5 -30.5 11
vertex 3.5 -30.5 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -25.5 11
vertex 28 -30.5 18.5
vertex 28 -30.5 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -25.5 11
vertex 28 -25.5 18.5
vertex 28 -30.5 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.5 -25.5 11
vertex 28 -25.5 18.5
vertex 28 -25.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.5 -25.5 11
vertex 3.5 -25.5 18.5
vertex 28 -25.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.5 -30.5 11
vertex 28 -30.5 18.5
vertex 3.5 -30.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.5 -30.5 11
vertex 28 -30.5 11
vertex 28 -30.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.5 -30.5 18.5
vertex 28 -51.9 18.5
vertex 28 -30.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.5 -30.5 18.5
vertex 3.5 -51.9 18.5
vertex 28 -51.9 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.5 -30.5 11
vertex 3.5 -51.9 18.5
vertex 3.5 -30.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.5 -30.5 11
vertex 3.5 -51.9 11
vertex 3.5 -51.9 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -30.5 11
vertex 28 -51.9 18.5
vertex 28 -51.9 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -30.5 11
vertex 28 -30.5 18.5
vertex 28 -51.9 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.5 -30.5 11
vertex 28 -30.5 18.5
vertex 28 -30.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.5 -30.5 11
vertex 3.5 -30.5 18.5
vertex 28 -30.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.5 -51.9 11
vertex 28 -51.9 18.5
vertex 3.5 -51.9 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.5 -51.9 11
vertex 28 -51.9 11
vertex 28 -51.9 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -4.1 18.5
vertex 92.5 -25.5 18.5
vertex 92.5 -4.1 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -4.1 18.5
vertex 68 -25.5 18.5
vertex 92.5 -25.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -4.1 11
vertex 68 -25.5 18.5
vertex 68 -4.1 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -4.1 11
vertex 68 -25.5 11
vertex 68 -25.5 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.5 -4.1 11
vertex 92.5 -25.5 18.5
vertex 92.5 -25.5 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.5 -4.1 11
vertex 92.5 -4.1 18.5
vertex 92.5 -25.5 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -4.1 11
vertex 92.5 -4.1 18.5
vertex 92.5 -4.1 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -4.1 11
vertex 68 -4.1 18.5
vertex 92.5 -4.1 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -25.5 11
vertex 92.5 -25.5 18.5
vertex 68 -25.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -25.5 11
vertex 92.5 -25.5 11
vertex 92.5 -25.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -25.5 18.5
vertex 92.5 -30.5 18.5
vertex 92.5 -25.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -25.5 18.5
vertex 68 -30.5 18.5
vertex 92.5 -30.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -25.5 11
vertex 68 -30.5 18.5
vertex 68 -25.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -25.5 11
vertex 68 -30.5 11
vertex 68 -30.5 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.5 -25.5 11
vertex 92.5 -30.5 18.5
vertex 92.5 -30.5 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.5 -25.5 11
vertex 92.5 -25.5 18.5
vertex 92.5 -30.5 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -25.5 11
vertex 92.5 -25.5 18.5
vertex 92.5 -25.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -25.5 11
vertex 68 -25.5 18.5
vertex 92.5 -25.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -30.5 11
vertex 92.5 -30.5 18.5
vertex 68 -30.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -30.5 11
vertex 92.5 -30.5 11
vertex 92.5 -30.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -30.5 18.5
vertex 92.5 -51.9 18.5
vertex 92.5 -30.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -30.5 18.5
vertex 68 -51.9 18.5
vertex 92.5 -51.9 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -30.5 11
vertex 68 -51.9 18.5
vertex 68 -30.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -30.5 11
vertex 68 -51.9 11
vertex 68 -51.9 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.5 -30.5 11
vertex 92.5 -51.9 18.5
vertex 92.5 -51.9 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.5 -30.5 11
vertex 92.5 -30.5 18.5
vertex 92.5 -51.9 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -30.5 11
vertex 92.5 -30.5 18.5
vertex 92.5 -30.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -30.5 11
vertex 68 -30.5 18.5
vertex 92.5 -30.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -51.9 11
vertex 92.5 -51.9 18.5
vertex 68 -51.9 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -51.9 11
vertex 92.5 -51.9 11
vertex 92.5 -51.9 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -0.5 18.5
vertex 28 -55.5 18.5
vertex 28 -0.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -0.5 18.5
vertex 0 -55.5 18.5
vertex 28 -55.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -0.5 11
vertex 0 -55.5 18.5
vertex 0 -0.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -0.5 11
vertex 0 -55.5 11
vertex 0 -55.5 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -0.5 11
vertex 28 -55.5 18.5
vertex 28 -55.5 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -0.5 11
vertex 28 -0.5 18.5
vertex 28 -55.5 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -0.5 11
vertex 28 -0.5 18.5
vertex 28 -0.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -0.5 11
vertex 0 -0.5 18.5
vertex 28 -0.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -55.5 11
vertex 28 -55.5 18.5
vertex 0 -55.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -55.5 11
vertex 28 -55.5 11
vertex 28 -55.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -0.5 18.5
vertex 96 -55.5 18.5
vertex 96 -0.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -0.5 18.5
vertex 68 -55.5 18.5
vertex 96 -55.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -0.5 11
vertex 68 -55.5 18.5
vertex 68 -0.5 18.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -0.5 11
vertex 68 -55.5 11
vertex 68 -55.5 18.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -0.5 11
vertex 96 -55.5 18.5
vertex 96 -55.5 11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -0.5 11
vertex 96 -0.5 18.5
vertex 96 -55.5 18.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -0.5 11
vertex 96 -0.5 18.5
vertex 96 -0.5 11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -0.5 11
vertex 68 -0.5 18.5
vertex 96 -0.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -55.5 11
vertex 96 -55.5 18.5
vertex 68 -55.5 18.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -55.5 11
vertex 96 -55.5 11
vertex 96 -55.5 18.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -25.5 19.8
vertex 23.5 -53 19.8
vertex 23.5 -25.5 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -25.5 19.8
vertex 0 -53 19.8
vertex 23.5 -53 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -25.5 18.7
vertex 0 -53 19.8
vertex 0 -25.5 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -25.5 18.7
vertex 0 -53 18.7
vertex 0 -53 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.5 -25.5 18.7
vertex 23.5 -53 19.8
vertex 23.5 -53 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.5 -25.5 18.7
vertex 23.5 -25.5 19.8
vertex 23.5 -53 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -25.5 18.7
vertex 23.5 -25.5 19.8
vertex 23.5 -25.5 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -25.5 18.7
vertex 0 -25.5 19.8
vertex 23.5 -25.5 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -53 18.7
vertex 23.5 -53 19.8
vertex 0 -53 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -53 18.7
vertex 23.5 -53 18.7
vertex 23.5 -53 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -26.6 20.8
vertex 22.4 -51.8 20.8
vertex 22.4 -26.6 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -26.6 20.8
vertex 1.2 -51.8 20.8
vertex 22.4 -51.8 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -26.6 19.8
vertex 1.2 -51.8 20.8
vertex 1.2 -26.6 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -26.6 19.8
vertex 1.2 -51.8 19.8
vertex 1.2 -51.8 20.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22.4 -26.6 19.8
vertex 22.4 -51.8 20.8
vertex 22.4 -51.8 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22.4 -26.6 19.8
vertex 22.4 -26.6 20.8
vertex 22.4 -51.8 20.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -26.6 19.8
vertex 22.4 -26.6 20.8
vertex 22.4 -26.6 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -26.6 19.8
vertex 1.2 -26.6 20.8
vertex 22.4 -26.6 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -51.8 19.8
vertex 22.4 -51.8 20.8
vertex 1.2 -51.8 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -51.8 19.8
vertex 22.4 -51.8 19.8
vertex 22.4 -51.8 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.3 -27.8 21.8
vertex 21.2 -50.7 21.8
vertex 21.2 -27.8 21.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.3 -27.8 21.8
vertex 2.3 -50.7 21.8
vertex 21.2 -50.7 21.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.3 -27.8 20.8
vertex 2.3 -50.7 21.8
vertex 2.3 -27.8 21.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.3 -27.8 20.8
vertex 2.3 -50.7 20.8
vertex 2.3 -50.7 21.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21.2 -27.8 20.8
vertex 21.2 -50.7 21.8
vertex 21.2 -50.7 20.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21.2 -27.8 20.8
vertex 21.2 -27.8 21.8
vertex 21.2 -50.7 21.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.3 -27.8 20.8
vertex 21.2 -27.8 21.8
vertex 21.2 -27.8 20.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.3 -27.8 20.8
vertex 2.3 -27.8 21.8
vertex 21.2 -27.8 21.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.3 -50.7 20.8
vertex 21.2 -50.7 21.8
vertex 2.3 -50.7 21.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.3 -50.7 20.8
vertex 21.2 -50.7 20.8
vertex 21.2 -50.7 21.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.4 -28.9 22.9
vertex 20.1 -49.5 22.9
vertex 20.1 -28.9 22.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.4 -28.9 22.9
vertex 3.4 -49.5 22.9
vertex 20.1 -49.5 22.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.4 -28.9 21.9
vertex 3.4 -49.5 22.9
vertex 3.4 -28.9 22.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.4 -28.9 21.9
vertex 3.4 -49.5 21.9
vertex 3.4 -49.5 22.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 20.1 -28.9 21.9
vertex 20.1 -49.5 22.9
vertex 20.1 -49.5 21.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 20.1 -28.9 21.9
vertex 20.1 -28.9 22.9
vertex 20.1 -49.5 22.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.4 -28.9 21.9
vertex 20.1 -28.9 22.9
vertex 20.1 -28.9 21.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.4 -28.9 21.9
vertex 3.4 -28.9 22.9
vertex 20.1 -28.9 22.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.4 -49.5 21.9
vertex 20.1 -49.5 22.9
vertex 3.4 -49.5 22.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.4 -49.5 21.9
vertex 20.1 -49.5 21.9
vertex 20.1 -49.5 22.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.5 -39.2 23.3
vertex 19.1 -39.3 23.3
vertex 19.1 -39.2 23.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.5 -39.2 23.3
vertex 4.5 -39.3 23.3
vertex 19.1 -39.3 23.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.5 -39.2 23
vertex 4.5 -39.3 23.3
vertex 4.5 -39.2 23.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.5 -39.2 23
vertex 4.5 -39.3 23
vertex 4.5 -39.3 23.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 19.1 -39.2 23
vertex 19.1 -39.3 23.3
vertex 19.1 -39.3 23
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 19.1 -39.2 23
vertex 19.1 -39.2 23.3
vertex 19.1 -39.3 23.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.5 -39.2 23
vertex 19.1 -39.2 23.3
vertex 19.1 -39.2 23
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.5 -39.2 23
vertex 4.5 -39.2 23.3
vertex 19.1 -39.2 23.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.5 -39.3 23
vertex 19.1 -39.3 23.3
vertex 4.5 -39.3 23.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.5 -39.3 23
vertex 19.1 -39.3 23
vertex 19.1 -39.3 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 5 -39.2 23.3
vertex 5 -39.2 23.8
vertex 5 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 5 -39.3 23.3
vertex 5 -39.2 23.8
vertex 5 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 5 -39.3 23.3
vertex 5 -39.2 23.8
vertex 4.9 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 4.9 -39.3 23.3
vertex 5 -39.2 23.8
vertex 4.9 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 4.9 -39.2 23.3
vertex 5 -39.2 23.8
vertex 4.9 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 4.9 -39.2 23.3
vertex 5 -39.2 23.8
vertex 5 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 5 -39.2 23.3
vertex 5 -39.2 23.8
vertex 5 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 5 -39.2 23.3
vertex 5 -39.2 23.8
vertex 5 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 6.2 -39.2 23.3
vertex 6.2 -39.2 23.8
vertex 6.2 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 6.2 -39.3 23.3
vertex 6.2 -39.2 23.8
vertex 6.2 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 6.2 -39.3 23.3
vertex 6.2 -39.2 23.8
vertex 6.1 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 6.1 -39.3 23.3
vertex 6.2 -39.2 23.8
vertex 6.1 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 6.1 -39.2 23.3
vertex 6.2 -39.2 23.8
vertex 6.1 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 6.1 -39.2 23.3
vertex 6.2 -39.2 23.8
vertex 6.2 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 6.2 -39.2 23.3
vertex 6.2 -39.2 23.8
vertex 6.2 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 6.2 -39.2 23.3
vertex 6.2 -39.2 23.8
vertex 6.2 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 7.4 -39.2 23.3
vertex 7.4 -39.2 23.8
vertex 7.4 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 7.4 -39.3 23.3
vertex 7.4 -39.2 23.8
vertex 7.4 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 7.4 -39.3 23.3
vertex 7.4 -39.2 23.8
vertex 7.3 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 7.3 -39.3 23.3
vertex 7.4 -39.2 23.8
vertex 7.3 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 7.3 -39.2 23.3
vertex 7.4 -39.2 23.8
vertex 7.3 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 7.3 -39.2 23.3
vertex 7.4 -39.2 23.8
vertex 7.4 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 7.4 -39.2 23.3
vertex 7.4 -39.2 23.8
vertex 7.4 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 7.4 -39.2 23.3
vertex 7.4 -39.2 23.8
vertex 7.4 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 8.6 -39.2 23.3
vertex 8.6 -39.2 23.8
vertex 8.6 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 8.6 -39.3 23.3
vertex 8.6 -39.2 23.8
vertex 8.6 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 8.6 -39.3 23.3
vertex 8.6 -39.2 23.8
vertex 8.5 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 8.5 -39.3 23.3
vertex 8.6 -39.2 23.8
vertex 8.5 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 8.5 -39.2 23.3
vertex 8.6 -39.2 23.8
vertex 8.5 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 8.5 -39.2 23.3
vertex 8.6 -39.2 23.8
vertex 8.6 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 8.6 -39.2 23.3
vertex 8.6 -39.2 23.8
vertex 8.6 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 8.6 -39.2 23.3
vertex 8.6 -39.2 23.8
vertex 8.6 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 9.8 -39.2 23.3
vertex 9.8 -39.2 23.8
vertex 9.8 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 9.8 -39.3 23.3
vertex 9.8 -39.2 23.8
vertex 9.8 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 9.8 -39.3 23.3
vertex 9.8 -39.2 23.8
vertex 9.7 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 9.7 -39.3 23.3
vertex 9.8 -39.2 23.8
vertex 9.7 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 9.7 -39.2 23.3
vertex 9.8 -39.2 23.8
vertex 9.7 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 9.7 -39.2 23.3
vertex 9.8 -39.2 23.8
vertex 9.8 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 9.8 -39.2 23.3
vertex 9.8 -39.2 23.8
vertex 9.8 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 9.8 -39.2 23.3
vertex 9.8 -39.2 23.8
vertex 9.8 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 11 -39.2 23.3
vertex 11 -39.2 23.8
vertex 11 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 11 -39.3 23.3
vertex 11 -39.2 23.8
vertex 11 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 11 -39.3 23.3
vertex 11 -39.2 23.8
vertex 10.9 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 10.9 -39.3 23.3
vertex 11 -39.2 23.8
vertex 10.9 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 10.9 -39.2 23.3
vertex 11 -39.2 23.8
vertex 10.9 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 10.9 -39.2 23.3
vertex 11 -39.2 23.8
vertex 11 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 11 -39.2 23.3
vertex 11 -39.2 23.8
vertex 11 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 11 -39.2 23.3
vertex 11 -39.2 23.8
vertex 11 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 12.2 -39.2 23.3
vertex 12.2 -39.2 23.8
vertex 12.2 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 12.2 -39.3 23.3
vertex 12.2 -39.2 23.8
vertex 12.2 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 12.2 -39.3 23.3
vertex 12.2 -39.2 23.8
vertex 12.1 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 12.1 -39.3 23.3
vertex 12.2 -39.2 23.8
vertex 12.1 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 12.1 -39.2 23.3
vertex 12.2 -39.2 23.8
vertex 12.1 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 12.1 -39.2 23.3
vertex 12.2 -39.2 23.8
vertex 12.2 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 12.2 -39.2 23.3
vertex 12.2 -39.2 23.8
vertex 12.2 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 12.2 -39.2 23.3
vertex 12.2 -39.2 23.8
vertex 12.2 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 13.4 -39.2 23.3
vertex 13.4 -39.2 23.8
vertex 13.4 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 13.4 -39.3 23.3
vertex 13.4 -39.2 23.8
vertex 13.4 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 13.4 -39.3 23.3
vertex 13.4 -39.2 23.8
vertex 13.3 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 13.3 -39.3 23.3
vertex 13.4 -39.2 23.8
vertex 13.3 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 13.3 -39.2 23.3
vertex 13.4 -39.2 23.8
vertex 13.3 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 13.3 -39.2 23.3
vertex 13.4 -39.2 23.8
vertex 13.4 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 13.4 -39.2 23.3
vertex 13.4 -39.2 23.8
vertex 13.4 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 13.4 -39.2 23.3
vertex 13.4 -39.2 23.8
vertex 13.4 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 14.6 -39.2 23.3
vertex 14.6 -39.2 23.8
vertex 14.6 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 14.6 -39.3 23.3
vertex 14.6 -39.2 23.8
vertex 14.6 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 14.6 -39.3 23.3
vertex 14.6 -39.2 23.8
vertex 14.5 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 14.5 -39.3 23.3
vertex 14.6 -39.2 23.8
vertex 14.5 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 14.5 -39.2 23.3
vertex 14.6 -39.2 23.8
vertex 14.5 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 14.5 -39.2 23.3
vertex 14.6 -39.2 23.8
vertex 14.6 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 14.6 -39.2 23.3
vertex 14.6 -39.2 23.8
vertex 14.6 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 14.6 -39.2 23.3
vertex 14.6 -39.2 23.8
vertex 14.6 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 15.8 -39.2 23.3
vertex 15.8 -39.2 23.8
vertex 15.8 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 15.8 -39.3 23.3
vertex 15.8 -39.2 23.8
vertex 15.8 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 15.8 -39.3 23.3
vertex 15.8 -39.2 23.8
vertex 15.7 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 15.7 -39.3 23.3
vertex 15.8 -39.2 23.8
vertex 15.7 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 15.7 -39.2 23.3
vertex 15.8 -39.2 23.8
vertex 15.7 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 15.7 -39.2 23.3
vertex 15.8 -39.2 23.8
vertex 15.8 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 15.8 -39.2 23.3
vertex 15.8 -39.2 23.8
vertex 15.8 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 15.8 -39.2 23.3
vertex 15.8 -39.2 23.8
vertex 15.8 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 17 -39.2 23.3
vertex 17 -39.2 23.8
vertex 17 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 17 -39.3 23.3
vertex 17 -39.2 23.8
vertex 17 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 17 -39.3 23.3
vertex 17 -39.2 23.8
vertex 16.9 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 16.9 -39.3 23.3
vertex 17 -39.2 23.8
vertex 16.9 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 16.9 -39.2 23.3
vertex 17 -39.2 23.8
vertex 16.9 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 16.9 -39.2 23.3
vertex 17 -39.2 23.8
vertex 17 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 17 -39.2 23.3
vertex 17 -39.2 23.8
vertex 17 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 17 -39.2 23.3
vertex 17 -39.2 23.8
vertex 17 -39.2 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 18.2 -39.2 23.3
vertex 18.2 -39.2 23.8
vertex 18.2 -39.3 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 18.2 -39.3 23.3
vertex 18.2 -39.2 23.8
vertex 18.2 -39.3 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 18.2 -39.3 23.3
vertex 18.2 -39.2 23.8
vertex 18.1 -39.3 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 18.1 -39.3 23.3
vertex 18.2 -39.2 23.8
vertex 18.1 -39.2 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 18.1 -39.2 23.3
vertex 18.2 -39.2 23.8
vertex 18.1 -39.2 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 18.1 -39.2 23.3
vertex 18.2 -39.2 23.8
vertex 18.2 -39.2 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 18.2 -39.2 23.3
vertex 18.2 -39.2 23.8
vertex 18.2 -39.2 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 18.2 -39.2 23.3
vertex 18.2 -39.2 23.8
vertex 18.2 -39.2 23.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 72.5 -3 19.8
vertex 96 -53 19.8
vertex 96 -3 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 72.5 -3 19.8
vertex 72.5 -53 19.8
vertex 96 -53 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 72.5 -3 18.7
vertex 72.5 -53 19.8
vertex 72.5 -3 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 72.5 -3 18.7
vertex 72.5 -53 18.7
vertex 72.5 -53 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -3 18.7
vertex 96 -53 19.8
vertex 96 -53 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -3 18.7
vertex 96 -3 19.8
vertex 96 -53 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 72.5 -3 18.7
vertex 96 -3 19.8
vertex 96 -3 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 72.5 -3 18.7
vertex 72.5 -3 19.8
vertex 96 -3 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 72.5 -53 18.7
vertex 96 -53 19.8
vertex 72.5 -53 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 72.5 -53 18.7
vertex 96 -53 18.7
vertex 96 -53 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 73.7 -4.1 20.8
vertex 94.9 -51.8 20.8
vertex 94.9 -4.1 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 73.7 -4.1 20.8
vertex 73.7 -51.8 20.8
vertex 94.9 -51.8 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 73.7 -4.1 19.8
vertex 73.7 -51.8 20.8
vertex 73.7 -4.1 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 73.7 -4.1 19.8
vertex 73.7 -51.8 19.8
vertex 73.7 -51.8 20.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -4.1 19.8
vertex 94.9 -51.8 20.8
vertex 94.9 -51.8 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -4.1 19.8
vertex 94.9 -4.1 20.8
vertex 94.9 -51.8 20.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 73.7 -4.1 19.8
vertex 94.9 -4.1 20.8
vertex 94.9 -4.1 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 73.7 -4.1 19.8
vertex 73.7 -4.1 20.8
vertex 94.9 -4.1 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 73.7 -51.8 19.8
vertex 94.9 -51.8 20.8
vertex 73.7 -51.8 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 73.7 -51.8 19.8
vertex 94.9 -51.8 19.8
vertex 94.9 -51.8 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74.8 -5.3 21.8
vertex 93.7 -50.7 21.8
vertex 93.7 -5.3 21.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74.8 -5.3 21.8
vertex 74.8 -50.7 21.8
vertex 93.7 -50.7 21.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 74.8 -5.3 20.8
vertex 74.8 -50.7 21.8
vertex 74.8 -5.3 21.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 74.8 -5.3 20.8
vertex 74.8 -50.7 20.8
vertex 74.8 -50.7 21.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 93.7 -5.3 20.8
vertex 93.7 -50.7 21.8
vertex 93.7 -50.7 20.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 93.7 -5.3 20.8
vertex 93.7 -5.3 21.8
vertex 93.7 -50.7 21.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 74.8 -5.3 20.8
vertex 93.7 -5.3 21.8
vertex 93.7 -5.3 20.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 74.8 -5.3 20.8
vertex 74.8 -5.3 21.8
vertex 93.7 -5.3 21.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 74.8 -50.7 20.8
vertex 93.7 -50.7 21.8
vertex 74.8 -50.7 21.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 74.8 -50.7 20.8
vertex 93.7 -50.7 20.8
vertex 93.7 -50.7 21.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 76 -6.4 22.9
vertex 92.6 -49.5 22.9
vertex 92.6 -6.4 22.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 76 -6.4 22.9
vertex 76 -49.5 22.9
vertex 92.6 -49.5 22.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 76 -6.4 21.9
vertex 76 -49.5 22.9
vertex 76 -6.4 22.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 76 -6.4 21.9
vertex 76 -49.5 21.9
vertex 76 -49.5 22.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.6 -6.4 21.9
vertex 92.6 -49.5 22.9
vertex 92.6 -49.5 21.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.6 -6.4 21.9
vertex 92.6 -6.4 22.9
vertex 92.6 -49.5 22.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 -6.4 21.9
vertex 92.6 -6.4 22.9
vertex 92.6 -6.4 21.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 -6.4 21.9
vertex 76 -6.4 22.9
vertex 92.6 -6.4 22.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 76 -49.5 21.9
vertex 92.6 -49.5 22.9
vertex 76 -49.5 22.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 76 -49.5 21.9
vertex 92.6 -49.5 21.9
vertex 92.6 -49.5 22.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 -27.9 23.3
vertex 91.6 -28.1 23.3
vertex 91.6 -27.9 23.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 -27.9 23.3
vertex 77 -28.1 23.3
vertex 91.6 -28.1 23.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 -27.9 23
vertex 77 -28.1 23.3
vertex 77 -27.9 23.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 -27.9 23
vertex 77 -28.1 23
vertex 77 -28.1 23.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 91.6 -27.9 23
vertex 91.6 -28.1 23.3
vertex 91.6 -28.1 23
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 91.6 -27.9 23
vertex 91.6 -27.9 23.3
vertex 91.6 -28.1 23.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 77 -27.9 23
vertex 91.6 -27.9 23.3
vertex 91.6 -27.9 23
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 77 -27.9 23
vertex 77 -27.9 23.3
vertex 91.6 -27.9 23.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 -28.1 23
vertex 91.6 -28.1 23.3
vertex 77 -28.1 23.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 -28.1 23
vertex 91.6 -28.1 23
vertex 91.6 -28.1 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 77.5 -28 23.3
vertex 77.5 -28 23.8
vertex 77.5 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 77.5 -28 23.3
vertex 77.5 -28 23.8
vertex 77.5 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 77.5 -28.1 23.3
vertex 77.5 -28 23.8
vertex 77.4 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 77.4 -28 23.3
vertex 77.5 -28 23.8
vertex 77.4 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 77.4 -28 23.3
vertex 77.5 -28 23.8
vertex 77.4 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 77.4 -28 23.3
vertex 77.5 -28 23.8
vertex 77.5 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 77.5 -27.9 23.3
vertex 77.5 -28 23.8
vertex 77.5 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 77.5 -28 23.3
vertex 77.5 -28 23.8
vertex 77.5 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 78.7 -28 23.3
vertex 78.7 -28 23.8
vertex 78.7 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 78.7 -28 23.3
vertex 78.7 -28 23.8
vertex 78.7 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 78.7 -28.1 23.3
vertex 78.7 -28 23.8
vertex 78.6 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 78.6 -28 23.3
vertex 78.7 -28 23.8
vertex 78.6 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 78.6 -28 23.3
vertex 78.7 -28 23.8
vertex 78.6 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 78.6 -28 23.3
vertex 78.7 -28 23.8
vertex 78.7 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 78.7 -27.9 23.3
vertex 78.7 -28 23.8
vertex 78.7 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 78.7 -28 23.3
vertex 78.7 -28 23.8
vertex 78.7 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 79.9 -28 23.3
vertex 79.9 -28 23.8
vertex 79.9 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 79.9 -28 23.3
vertex 79.9 -28 23.8
vertex 79.9 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 79.9 -28.1 23.3
vertex 79.9 -28 23.8
vertex 79.8 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 79.8 -28 23.3
vertex 79.9 -28 23.8
vertex 79.8 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 79.8 -28 23.3
vertex 79.9 -28 23.8
vertex 79.8 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 79.8 -28 23.3
vertex 79.9 -28 23.8
vertex 79.9 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 79.9 -27.9 23.3
vertex 79.9 -28 23.8
vertex 79.9 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 79.9 -28 23.3
vertex 79.9 -28 23.8
vertex 79.9 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 81.1 -28 23.3
vertex 81.1 -28 23.8
vertex 81.1 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 81.1 -28 23.3
vertex 81.1 -28 23.8
vertex 81.1 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 81.1 -28.1 23.3
vertex 81.1 -28 23.8
vertex 81 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 81 -28 23.3
vertex 81.1 -28 23.8
vertex 81 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 81 -28 23.3
vertex 81.1 -28 23.8
vertex 81 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 81 -28 23.3
vertex 81.1 -28 23.8
vertex 81.1 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 81.1 -27.9 23.3
vertex 81.1 -28 23.8
vertex 81.1 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 81.1 -28 23.3
vertex 81.1 -28 23.8
vertex 81.1 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 82.3 -28 23.3
vertex 82.3 -28 23.8
vertex 82.3 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 82.3 -28 23.3
vertex 82.3 -28 23.8
vertex 82.3 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 82.3 -28.1 23.3
vertex 82.3 -28 23.8
vertex 82.2 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 82.2 -28 23.3
vertex 82.3 -28 23.8
vertex 82.2 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 82.2 -28 23.3
vertex 82.3 -28 23.8
vertex 82.2 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 82.2 -28 23.3
vertex 82.3 -28 23.8
vertex 82.3 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 82.3 -27.9 23.3
vertex 82.3 -28 23.8
vertex 82.3 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 82.3 -28 23.3
vertex 82.3 -28 23.8
vertex 82.3 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 83.5 -28 23.3
vertex 83.5 -28 23.8
vertex 83.5 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 83.5 -28 23.3
vertex 83.5 -28 23.8
vertex 83.5 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 83.5 -28.1 23.3
vertex 83.5 -28 23.8
vertex 83.4 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 83.4 -28 23.3
vertex 83.5 -28 23.8
vertex 83.4 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 83.4 -28 23.3
vertex 83.5 -28 23.8
vertex 83.4 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 83.4 -28 23.3
vertex 83.5 -28 23.8
vertex 83.5 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 83.5 -27.9 23.3
vertex 83.5 -28 23.8
vertex 83.5 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 83.5 -28 23.3
vertex 83.5 -28 23.8
vertex 83.5 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 84.7 -28 23.3
vertex 84.7 -28 23.8
vertex 84.7 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 84.7 -28 23.3
vertex 84.7 -28 23.8
vertex 84.7 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 84.7 -28.1 23.3
vertex 84.7 -28 23.8
vertex 84.6 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 84.6 -28 23.3
vertex 84.7 -28 23.8
vertex 84.6 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 84.6 -28 23.3
vertex 84.7 -28 23.8
vertex 84.6 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 84.6 -28 23.3
vertex 84.7 -28 23.8
vertex 84.7 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 84.7 -27.9 23.3
vertex 84.7 -28 23.8
vertex 84.7 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 84.7 -28 23.3
vertex 84.7 -28 23.8
vertex 84.7 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 85.9 -28 23.3
vertex 85.9 -28 23.8
vertex 85.9 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 85.9 -28 23.3
vertex 85.9 -28 23.8
vertex 85.9 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 85.9 -28.1 23.3
vertex 85.9 -28 23.8
vertex 85.8 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 85.8 -28 23.3
vertex 85.9 -28 23.8
vertex 85.8 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 85.8 -28 23.3
vertex 85.9 -28 23.8
vertex 85.8 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 85.8 -28 23.3
vertex 85.9 -28 23.8
vertex 85.9 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 85.9 -27.9 23.3
vertex 85.9 -28 23.8
vertex 85.9 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 85.9 -28 23.3
vertex 85.9 -28 23.8
vertex 85.9 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 87.1 -28 23.3
vertex 87.1 -28 23.8
vertex 87.1 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 87.1 -28 23.3
vertex 87.1 -28 23.8
vertex 87.1 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 87.1 -28.1 23.3
vertex 87.1 -28 23.8
vertex 87 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 87 -28 23.3
vertex 87.1 -28 23.8
vertex 87 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 87 -28 23.3
vertex 87.1 -28 23.8
vertex 87 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 87 -28 23.3
vertex 87.1 -28 23.8
vertex 87.1 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 87.1 -27.9 23.3
vertex 87.1 -28 23.8
vertex 87.1 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 87.1 -28 23.3
vertex 87.1 -28 23.8
vertex 87.1 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 88.3 -28 23.3
vertex 88.3 -28 23.8
vertex 88.3 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 88.3 -28 23.3
vertex 88.3 -28 23.8
vertex 88.3 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 88.3 -28.1 23.3
vertex 88.3 -28 23.8
vertex 88.2 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 88.2 -28 23.3
vertex 88.3 -28 23.8
vertex 88.2 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 88.2 -28 23.3
vertex 88.3 -28 23.8
vertex 88.2 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 88.2 -28 23.3
vertex 88.3 -28 23.8
vertex 88.3 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 88.3 -27.9 23.3
vertex 88.3 -28 23.8
vertex 88.3 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 88.3 -28 23.3
vertex 88.3 -28 23.8
vertex 88.3 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 89.5 -28 23.3
vertex 89.5 -28 23.8
vertex 89.5 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 89.5 -28 23.3
vertex 89.5 -28 23.8
vertex 89.5 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 89.5 -28.1 23.3
vertex 89.5 -28 23.8
vertex 89.4 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 89.4 -28 23.3
vertex 89.5 -28 23.8
vertex 89.4 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 89.4 -28 23.3
vertex 89.5 -28 23.8
vertex 89.4 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 89.4 -28 23.3
vertex 89.5 -28 23.8
vertex 89.5 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 89.5 -27.9 23.3
vertex 89.5 -28 23.8
vertex 89.5 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 89.5 -28 23.3
vertex 89.5 -28 23.8
vertex 89.5 -28 23.3
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 90.7 -28 23.3
vertex 90.7 -28 23.8
vertex 90.7 -28 23.3
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 90.7 -28 23.3
vertex 90.7 -28 23.8
vertex 90.7 -28.1 23.3
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 90.7 -28.1 23.3
vertex 90.7 -28 23.8
vertex 90.6 -28 23.3
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 90.6 -28 23.3
vertex 90.7 -28 23.8
vertex 90.6 -28 23.3
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 90.6 -28 23.3
vertex 90.7 -28 23.8
vertex 90.6 -28 23.3
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 90.6 -28 23.3
vertex 90.7 -28 23.8
vertex 90.7 -27.9 23.3
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 90.7 -27.9 23.3
vertex 90.7 -28 23.8
vertex 90.7 -28 23.3
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 90.7 -28 23.3
vertex 90.7 -28 23.8
vertex 90.7 -28 23.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.5 -25.5 19.8
vertex 28 -30.5 19.8
vertex 28 -25.5 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.5 -25.5 19.8
vertex 23.5 -30.5 19.8
vertex 28 -30.5 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.5 -25.5 18.7
vertex 23.5 -30.5 19.8
vertex 23.5 -25.5 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.5 -25.5 18.7
vertex 23.5 -30.5 18.7
vertex 23.5 -30.5 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -25.5 18.7
vertex 28 -30.5 19.8
vertex 28 -30.5 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -25.5 18.7
vertex 28 -25.5 19.8
vertex 28 -30.5 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.5 -25.5 18.7
vertex 28 -25.5 19.8
vertex 28 -25.5 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.5 -25.5 18.7
vertex 23.5 -25.5 19.8
vertex 28 -25.5 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.5 -30.5 18.7
vertex 28 -30.5 19.8
vertex 23.5 -30.5 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.5 -30.5 18.7
vertex 28 -30.5 18.7
vertex 28 -30.5 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24.7 -26.6 20.8
vertex 26.9 -29.3 20.8
vertex 26.9 -26.6 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24.7 -26.6 20.8
vertex 24.7 -29.3 20.8
vertex 26.9 -29.3 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24.7 -26.6 19.8
vertex 24.7 -29.3 20.8
vertex 24.7 -26.6 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24.7 -26.6 19.8
vertex 24.7 -29.3 19.8
vertex 24.7 -29.3 20.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 26.9 -26.6 19.8
vertex 26.9 -29.3 20.8
vertex 26.9 -29.3 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 26.9 -26.6 19.8
vertex 26.9 -26.6 20.8
vertex 26.9 -29.3 20.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 24.7 -26.6 19.8
vertex 26.9 -26.6 20.8
vertex 26.9 -26.6 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 24.7 -26.6 19.8
vertex 24.7 -26.6 20.8
vertex 26.9 -26.6 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24.7 -29.3 19.8
vertex 26.9 -29.3 20.8
vertex 24.7 -29.3 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24.7 -29.3 19.8
vertex 26.9 -29.3 19.8
vertex 26.9 -29.3 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 25.7 -27.9 21.3
vertex 25.9 -28.1 21.3
vertex 25.9 -27.9 21.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 25.7 -27.9 21.3
vertex 25.7 -28.1 21.3
vertex 25.9 -28.1 21.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 25.7 -27.9 20.9
vertex 25.7 -28.1 21.3
vertex 25.7 -27.9 21.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 25.7 -27.9 20.9
vertex 25.7 -28.1 20.9
vertex 25.7 -28.1 21.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 25.9 -27.9 20.9
vertex 25.9 -28.1 21.3
vertex 25.9 -28.1 20.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 25.9 -27.9 20.9
vertex 25.9 -27.9 21.3
vertex 25.9 -28.1 21.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 25.7 -27.9 20.9
vertex 25.9 -27.9 21.3
vertex 25.9 -27.9 20.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 25.7 -27.9 20.9
vertex 25.7 -27.9 21.3
vertex 25.9 -27.9 21.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 25.7 -28.1 20.9
vertex 25.9 -28.1 21.3
vertex 25.7 -28.1 21.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 25.7 -28.1 20.9
vertex 25.9 -28.1 20.9
vertex 25.9 -28.1 21.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -3 19.8
vertex 72.5 -30.5 19.8
vertex 72.5 -3 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 68 -3 19.8
vertex 68 -30.5 19.8
vertex 72.5 -30.5 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -3 18.7
vertex 68 -30.5 19.8
vertex 68 -3 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 68 -3 18.7
vertex 68 -30.5 18.7
vertex 68 -30.5 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 72.5 -3 18.7
vertex 72.5 -30.5 19.8
vertex 72.5 -30.5 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 72.5 -3 18.7
vertex 72.5 -3 19.8
vertex 72.5 -30.5 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -3 18.7
vertex 72.5 -3 19.8
vertex 72.5 -3 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 68 -3 18.7
vertex 68 -3 19.8
vertex 72.5 -3 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -30.5 18.7
vertex 72.5 -30.5 19.8
vertex 68 -30.5 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 68 -30.5 18.7
vertex 72.5 -30.5 18.7
vertex 72.5 -30.5 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 69.2 -4.1 20.8
vertex 71.4 -29.3 20.8
vertex 71.4 -4.1 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 69.2 -4.1 20.8
vertex 69.2 -29.3 20.8
vertex 71.4 -29.3 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 69.2 -4.1 19.8
vertex 69.2 -29.3 20.8
vertex 69.2 -4.1 20.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 69.2 -4.1 19.8
vertex 69.2 -29.3 19.8
vertex 69.2 -29.3 20.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 71.4 -4.1 19.8
vertex 71.4 -29.3 20.8
vertex 71.4 -29.3 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 71.4 -4.1 19.8
vertex 71.4 -4.1 20.8
vertex 71.4 -29.3 20.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 69.2 -4.1 19.8
vertex 71.4 -4.1 20.8
vertex 71.4 -4.1 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 69.2 -4.1 19.8
vertex 69.2 -4.1 20.8
vertex 71.4 -4.1 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 69.2 -29.3 19.8
vertex 71.4 -29.3 20.8
vertex 69.2 -29.3 20.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 69.2 -29.3 19.8
vertex 71.4 -29.3 19.8
vertex 71.4 -29.3 20.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 70.2 -16.7 21.3
vertex 70.4 -16.8 21.3
vertex 70.4 -16.7 21.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 70.2 -16.7 21.3
vertex 70.2 -16.8 21.3
vertex 70.4 -16.8 21.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 70.2 -16.7 20.9
vertex 70.2 -16.8 21.3
vertex 70.2 -16.7 21.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 70.2 -16.7 20.9
vertex 70.2 -16.8 20.9
vertex 70.2 -16.8 21.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70.4 -16.7 20.9
vertex 70.4 -16.8 21.3
vertex 70.4 -16.8 20.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 70.4 -16.7 20.9
vertex 70.4 -16.7 21.3
vertex 70.4 -16.8 21.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 70.2 -16.7 20.9
vertex 70.4 -16.7 21.3
vertex 70.4 -16.7 20.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 70.2 -16.7 20.9
vertex 70.2 -16.7 21.3
vertex 70.4 -16.7 21.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 70.2 -16.8 20.9
vertex 70.4 -16.8 21.3
vertex 70.2 -16.8 21.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 70.2 -16.8 20.9
vertex 70.4 -16.8 20.9
vertex 70.4 -16.8 21.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -3 19.8
vertex 28 -8 19.8
vertex 28 -3 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -3 19.8
vertex 0 -8 19.8
vertex 28 -8 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -3 18.7
vertex 0 -8 19.8
vertex 0 -3 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -3 18.7
vertex 0 -8 18.7
vertex 0 -8 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -3 18.7
vertex 28 -8 19.8
vertex 28 -8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -3 18.7
vertex 28 -3 19.8
vertex 28 -8 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -3 18.7
vertex 28 -3 19.8
vertex 28 -3 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -3 18.7
vertex 0 -3 19.8
vertex 28 -3 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -8 18.7
vertex 28 -8 19.8
vertex 0 -8 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -8 18.7
vertex 28 -8 18.7
vertex 28 -8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -5.4 20.2
vertex 27 -5.6 20.2
vertex 27 -5.4 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -5.4 20.2
vertex 1 -5.6 20.2
vertex 27 -5.6 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -5.4 19.8
vertex 1 -5.6 20.2
vertex 1 -5.4 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -5.4 19.8
vertex 1 -5.6 19.8
vertex 1 -5.6 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 27 -5.4 19.8
vertex 27 -5.6 20.2
vertex 27 -5.6 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 27 -5.4 19.8
vertex 27 -5.4 20.2
vertex 27 -5.6 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 -5.4 19.8
vertex 27 -5.4 20.2
vertex 27 -5.4 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 -5.4 19.8
vertex 1 -5.4 20.2
vertex 27 -5.4 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -5.6 19.8
vertex 27 -5.6 20.2
vertex 1 -5.6 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -5.6 19.8
vertex 27 -5.6 19.8
vertex 27 -5.6 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 1.6 -5.5 20.2
vertex 1.5 -5.5 20.7
vertex 1.5 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 1.5 -5.5 20.2
vertex 1.5 -5.5 20.7
vertex 1.5 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 1.5 -5.6 20.2
vertex 1.5 -5.5 20.7
vertex 1.5 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 1.5 -5.5 20.2
vertex 1.5 -5.5 20.7
vertex 1.4 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 1.4 -5.5 20.2
vertex 1.5 -5.5 20.7
vertex 1.5 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 1.5 -5.5 20.2
vertex 1.5 -5.5 20.7
vertex 1.5 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 1.5 -5.4 20.2
vertex 1.5 -5.5 20.7
vertex 1.5 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 1.5 -5.5 20.2
vertex 1.5 -5.5 20.7
vertex 1.6 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 2.8 -5.5 20.2
vertex 2.7 -5.5 20.7
vertex 2.7 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 2.7 -5.5 20.2
vertex 2.7 -5.5 20.7
vertex 2.7 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 2.7 -5.6 20.2
vertex 2.7 -5.5 20.7
vertex 2.7 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 2.7 -5.5 20.2
vertex 2.7 -5.5 20.7
vertex 2.6 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 2.6 -5.5 20.2
vertex 2.7 -5.5 20.7
vertex 2.7 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 2.7 -5.5 20.2
vertex 2.7 -5.5 20.7
vertex 2.7 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 2.7 -5.4 20.2
vertex 2.7 -5.5 20.7
vertex 2.7 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 2.7 -5.5 20.2
vertex 2.7 -5.5 20.7
vertex 2.8 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 4 -5.5 20.2
vertex 3.9 -5.5 20.7
vertex 3.9 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 3.9 -5.5 20.2
vertex 3.9 -5.5 20.7
vertex 3.9 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 3.9 -5.6 20.2
vertex 3.9 -5.5 20.7
vertex 3.9 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 3.9 -5.5 20.2
vertex 3.9 -5.5 20.7
vertex 3.8 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 3.8 -5.5 20.2
vertex 3.9 -5.5 20.7
vertex 3.9 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 3.9 -5.5 20.2
vertex 3.9 -5.5 20.7
vertex 3.9 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 3.9 -5.4 20.2
vertex 3.9 -5.5 20.7
vertex 3.9 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 3.9 -5.5 20.2
vertex 3.9 -5.5 20.7
vertex 4 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 5.2 -5.5 20.2
vertex 5.1 -5.5 20.7
vertex 5.1 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 5.1 -5.5 20.2
vertex 5.1 -5.5 20.7
vertex 5.1 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 5.1 -5.6 20.2
vertex 5.1 -5.5 20.7
vertex 5.1 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 5.1 -5.5 20.2
vertex 5.1 -5.5 20.7
vertex 5 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 5 -5.5 20.2
vertex 5.1 -5.5 20.7
vertex 5.1 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 5.1 -5.5 20.2
vertex 5.1 -5.5 20.7
vertex 5.1 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 5.1 -5.4 20.2
vertex 5.1 -5.5 20.7
vertex 5.1 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 5.1 -5.5 20.2
vertex 5.1 -5.5 20.7
vertex 5.2 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 6.4 -5.5 20.2
vertex 6.3 -5.5 20.7
vertex 6.3 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 6.3 -5.5 20.2
vertex 6.3 -5.5 20.7
vertex 6.3 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 6.3 -5.6 20.2
vertex 6.3 -5.5 20.7
vertex 6.3 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 6.3 -5.5 20.2
vertex 6.3 -5.5 20.7
vertex 6.2 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 6.2 -5.5 20.2
vertex 6.3 -5.5 20.7
vertex 6.3 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 6.3 -5.5 20.2
vertex 6.3 -5.5 20.7
vertex 6.3 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 6.3 -5.4 20.2
vertex 6.3 -5.5 20.7
vertex 6.3 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 6.3 -5.5 20.2
vertex 6.3 -5.5 20.7
vertex 6.4 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 7.6 -5.5 20.2
vertex 7.5 -5.5 20.7
vertex 7.5 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 7.5 -5.5 20.2
vertex 7.5 -5.5 20.7
vertex 7.5 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 7.5 -5.6 20.2
vertex 7.5 -5.5 20.7
vertex 7.5 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 7.5 -5.5 20.2
vertex 7.5 -5.5 20.7
vertex 7.4 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 7.4 -5.5 20.2
vertex 7.5 -5.5 20.7
vertex 7.5 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 7.5 -5.5 20.2
vertex 7.5 -5.5 20.7
vertex 7.5 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 7.5 -5.4 20.2
vertex 7.5 -5.5 20.7
vertex 7.5 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 7.5 -5.5 20.2
vertex 7.5 -5.5 20.7
vertex 7.6 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 8.8 -5.5 20.2
vertex 8.7 -5.5 20.7
vertex 8.7 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 8.7 -5.5 20.2
vertex 8.7 -5.5 20.7
vertex 8.7 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 8.7 -5.6 20.2
vertex 8.7 -5.5 20.7
vertex 8.7 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 8.7 -5.5 20.2
vertex 8.7 -5.5 20.7
vertex 8.6 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 8.6 -5.5 20.2
vertex 8.7 -5.5 20.7
vertex 8.7 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 8.7 -5.5 20.2
vertex 8.7 -5.5 20.7
vertex 8.7 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 8.7 -5.4 20.2
vertex 8.7 -5.5 20.7
vertex 8.7 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 8.7 -5.5 20.2
vertex 8.7 -5.5 20.7
vertex 8.8 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 10 -5.5 20.2
vertex 9.9 -5.5 20.7
vertex 9.9 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 9.9 -5.5 20.2
vertex 9.9 -5.5 20.7
vertex 9.9 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 9.9 -5.6 20.2
vertex 9.9 -5.5 20.7
vertex 9.9 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 9.9 -5.5 20.2
vertex 9.9 -5.5 20.7
vertex 9.8 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 9.8 -5.5 20.2
vertex 9.9 -5.5 20.7
vertex 9.9 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 9.9 -5.5 20.2
vertex 9.9 -5.5 20.7
vertex 9.9 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 9.9 -5.4 20.2
vertex 9.9 -5.5 20.7
vertex 9.9 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 9.9 -5.5 20.2
vertex 9.9 -5.5 20.7
vertex 10 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 11.2 -5.5 20.2
vertex 11.1 -5.5 20.7
vertex 11.1 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 11.1 -5.5 20.2
vertex 11.1 -5.5 20.7
vertex 11.1 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 11.1 -5.6 20.2
vertex 11.1 -5.5 20.7
vertex 11.1 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 11.1 -5.5 20.2
vertex 11.1 -5.5 20.7
vertex 11 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 11 -5.5 20.2
vertex 11.1 -5.5 20.7
vertex 11.1 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 11.1 -5.5 20.2
vertex 11.1 -5.5 20.7
vertex 11.1 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 11.1 -5.4 20.2
vertex 11.1 -5.5 20.7
vertex 11.1 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 11.1 -5.5 20.2
vertex 11.1 -5.5 20.7
vertex 11.2 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 12.4 -5.5 20.2
vertex 12.3 -5.5 20.7
vertex 12.3 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 12.3 -5.5 20.2
vertex 12.3 -5.5 20.7
vertex 12.3 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 12.3 -5.6 20.2
vertex 12.3 -5.5 20.7
vertex 12.3 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 12.3 -5.5 20.2
vertex 12.3 -5.5 20.7
vertex 12.2 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 12.2 -5.5 20.2
vertex 12.3 -5.5 20.7
vertex 12.3 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 12.3 -5.5 20.2
vertex 12.3 -5.5 20.7
vertex 12.3 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 12.3 -5.4 20.2
vertex 12.3 -5.5 20.7
vertex 12.3 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 12.3 -5.5 20.2
vertex 12.3 -5.5 20.7
vertex 12.4 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 13.6 -5.5 20.2
vertex 13.5 -5.5 20.7
vertex 13.5 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 13.5 -5.5 20.2
vertex 13.5 -5.5 20.7
vertex 13.5 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 13.5 -5.6 20.2
vertex 13.5 -5.5 20.7
vertex 13.5 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 13.5 -5.5 20.2
vertex 13.5 -5.5 20.7
vertex 13.4 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 13.4 -5.5 20.2
vertex 13.5 -5.5 20.7
vertex 13.5 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 13.5 -5.5 20.2
vertex 13.5 -5.5 20.7
vertex 13.5 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 13.5 -5.4 20.2
vertex 13.5 -5.5 20.7
vertex 13.5 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 13.5 -5.5 20.2
vertex 13.5 -5.5 20.7
vertex 13.6 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 14.8 -5.5 20.2
vertex 14.7 -5.5 20.7
vertex 14.7 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 14.7 -5.5 20.2
vertex 14.7 -5.5 20.7
vertex 14.7 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 14.7 -5.6 20.2
vertex 14.7 -5.5 20.7
vertex 14.7 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 14.7 -5.5 20.2
vertex 14.7 -5.5 20.7
vertex 14.6 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 14.6 -5.5 20.2
vertex 14.7 -5.5 20.7
vertex 14.7 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 14.7 -5.5 20.2
vertex 14.7 -5.5 20.7
vertex 14.7 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 14.7 -5.4 20.2
vertex 14.7 -5.5 20.7
vertex 14.7 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 14.7 -5.5 20.2
vertex 14.7 -5.5 20.7
vertex 14.8 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 16 -5.5 20.2
vertex 15.9 -5.5 20.7
vertex 15.9 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 15.9 -5.5 20.2
vertex 15.9 -5.5 20.7
vertex 15.9 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 15.9 -5.6 20.2
vertex 15.9 -5.5 20.7
vertex 15.9 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 15.9 -5.5 20.2
vertex 15.9 -5.5 20.7
vertex 15.8 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 15.8 -5.5 20.2
vertex 15.9 -5.5 20.7
vertex 15.9 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 15.9 -5.5 20.2
vertex 15.9 -5.5 20.7
vertex 15.9 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 15.9 -5.4 20.2
vertex 15.9 -5.5 20.7
vertex 15.9 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 15.9 -5.5 20.2
vertex 15.9 -5.5 20.7
vertex 16 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 17.2 -5.5 20.2
vertex 17.1 -5.5 20.7
vertex 17.1 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 17.1 -5.5 20.2
vertex 17.1 -5.5 20.7
vertex 17.1 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 17.1 -5.6 20.2
vertex 17.1 -5.5 20.7
vertex 17.1 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 17.1 -5.5 20.2
vertex 17.1 -5.5 20.7
vertex 17 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 17 -5.5 20.2
vertex 17.1 -5.5 20.7
vertex 17.1 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 17.1 -5.5 20.2
vertex 17.1 -5.5 20.7
vertex 17.1 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 17.1 -5.4 20.2
vertex 17.1 -5.5 20.7
vertex 17.1 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 17.1 -5.5 20.2
vertex 17.1 -5.5 20.7
vertex 17.2 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 18.4 -5.5 20.2
vertex 18.3 -5.5 20.7
vertex 18.3 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 18.3 -5.5 20.2
vertex 18.3 -5.5 20.7
vertex 18.3 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 18.3 -5.6 20.2
vertex 18.3 -5.5 20.7
vertex 18.3 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 18.3 -5.5 20.2
vertex 18.3 -5.5 20.7
vertex 18.2 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 18.2 -5.5 20.2
vertex 18.3 -5.5 20.7
vertex 18.3 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 18.3 -5.5 20.2
vertex 18.3 -5.5 20.7
vertex 18.3 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 18.3 -5.4 20.2
vertex 18.3 -5.5 20.7
vertex 18.3 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 18.3 -5.5 20.2
vertex 18.3 -5.5 20.7
vertex 18.4 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 19.6 -5.5 20.2
vertex 19.5 -5.5 20.7
vertex 19.5 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 19.5 -5.5 20.2
vertex 19.5 -5.5 20.7
vertex 19.5 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 19.5 -5.6 20.2
vertex 19.5 -5.5 20.7
vertex 19.5 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 19.5 -5.5 20.2
vertex 19.5 -5.5 20.7
vertex 19.4 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 19.4 -5.5 20.2
vertex 19.5 -5.5 20.7
vertex 19.5 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 19.5 -5.5 20.2
vertex 19.5 -5.5 20.7
vertex 19.5 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 19.5 -5.4 20.2
vertex 19.5 -5.5 20.7
vertex 19.5 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 19.5 -5.5 20.2
vertex 19.5 -5.5 20.7
vertex 19.6 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 20.8 -5.5 20.2
vertex 20.7 -5.5 20.7
vertex 20.7 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 20.7 -5.5 20.2
vertex 20.7 -5.5 20.7
vertex 20.7 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 20.7 -5.6 20.2
vertex 20.7 -5.5 20.7
vertex 20.7 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 20.7 -5.5 20.2
vertex 20.7 -5.5 20.7
vertex 20.6 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 20.6 -5.5 20.2
vertex 20.7 -5.5 20.7
vertex 20.7 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 20.7 -5.5 20.2
vertex 20.7 -5.5 20.7
vertex 20.7 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 20.7 -5.4 20.2
vertex 20.7 -5.5 20.7
vertex 20.7 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 20.7 -5.5 20.2
vertex 20.7 -5.5 20.7
vertex 20.8 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 22 -5.5 20.2
vertex 21.9 -5.5 20.7
vertex 21.9 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 21.9 -5.5 20.2
vertex 21.9 -5.5 20.7
vertex 21.9 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 21.9 -5.6 20.2
vertex 21.9 -5.5 20.7
vertex 21.9 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 21.9 -5.5 20.2
vertex 21.9 -5.5 20.7
vertex 21.8 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 21.8 -5.5 20.2
vertex 21.9 -5.5 20.7
vertex 21.9 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 21.9 -5.5 20.2
vertex 21.9 -5.5 20.7
vertex 21.9 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 21.9 -5.4 20.2
vertex 21.9 -5.5 20.7
vertex 21.9 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 21.9 -5.5 20.2
vertex 21.9 -5.5 20.7
vertex 22 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 23.2 -5.5 20.2
vertex 23.1 -5.5 20.7
vertex 23.1 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 23.1 -5.5 20.2
vertex 23.1 -5.5 20.7
vertex 23.1 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 23.1 -5.6 20.2
vertex 23.1 -5.5 20.7
vertex 23.1 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 23.1 -5.5 20.2
vertex 23.1 -5.5 20.7
vertex 23 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 23 -5.5 20.2
vertex 23.1 -5.5 20.7
vertex 23.1 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 23.1 -5.5 20.2
vertex 23.1 -5.5 20.7
vertex 23.1 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 23.1 -5.4 20.2
vertex 23.1 -5.5 20.7
vertex 23.1 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 23.1 -5.5 20.2
vertex 23.1 -5.5 20.7
vertex 23.2 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 24.4 -5.5 20.2
vertex 24.3 -5.5 20.7
vertex 24.3 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 24.3 -5.5 20.2
vertex 24.3 -5.5 20.7
vertex 24.3 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 24.3 -5.6 20.2
vertex 24.3 -5.5 20.7
vertex 24.3 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 24.3 -5.5 20.2
vertex 24.3 -5.5 20.7
vertex 24.2 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 24.2 -5.5 20.2
vertex 24.3 -5.5 20.7
vertex 24.3 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 24.3 -5.5 20.2
vertex 24.3 -5.5 20.7
vertex 24.3 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 24.3 -5.4 20.2
vertex 24.3 -5.5 20.7
vertex 24.3 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 24.3 -5.5 20.2
vertex 24.3 -5.5 20.7
vertex 24.4 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 25.6 -5.5 20.2
vertex 25.5 -5.5 20.7
vertex 25.5 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 25.5 -5.5 20.2
vertex 25.5 -5.5 20.7
vertex 25.5 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 25.5 -5.6 20.2
vertex 25.5 -5.5 20.7
vertex 25.5 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 25.5 -5.5 20.2
vertex 25.5 -5.5 20.7
vertex 25.4 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 25.4 -5.5 20.2
vertex 25.5 -5.5 20.7
vertex 25.5 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 25.5 -5.5 20.2
vertex 25.5 -5.5 20.7
vertex 25.5 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 25.5 -5.4 20.2
vertex 25.5 -5.5 20.7
vertex 25.5 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 25.5 -5.5 20.2
vertex 25.5 -5.5 20.7
vertex 25.6 -5.5 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 26.8 -5.5 20.2
vertex 26.7 -5.5 20.7
vertex 26.7 -5.5 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 26.7 -5.5 20.2
vertex 26.7 -5.5 20.7
vertex 26.7 -5.6 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 26.7 -5.6 20.2
vertex 26.7 -5.5 20.7
vertex 26.7 -5.5 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 26.7 -5.5 20.2
vertex 26.7 -5.5 20.7
vertex 26.6 -5.5 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 26.6 -5.5 20.2
vertex 26.7 -5.5 20.7
vertex 26.7 -5.5 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 26.7 -5.5 20.2
vertex 26.7 -5.5 20.7
vertex 26.7 -5.4 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 26.7 -5.4 20.2
vertex 26.7 -5.5 20.7
vertex 26.7 -5.5 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 26.7 -5.5 20.2
vertex 26.7 -5.5 20.7
vertex 26.8 -5.5 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -24 19.8
vertex 28 -25.5 19.8
vertex 28 -24 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -24 19.8
vertex 0 -25.5 19.8
vertex 28 -25.5 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -24 18.7
vertex 0 -25.5 19.8
vertex 0 -24 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -24 18.7
vertex 0 -25.5 18.7
vertex 0 -25.5 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -24 18.7
vertex 28 -25.5 19.8
vertex 28 -25.5 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -24 18.7
vertex 28 -24 19.8
vertex 28 -25.5 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -24 18.7
vertex 28 -24 19.8
vertex 28 -24 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -24 18.7
vertex 0 -24 19.8
vertex 28 -24 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -25.5 18.7
vertex 28 -25.5 19.8
vertex 0 -25.5 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -25.5 18.7
vertex 28 -25.5 18.7
vertex 28 -25.5 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -24.7 20.2
vertex 27 -24.8 20.2
vertex 27 -24.7 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -24.7 20.2
vertex 1 -24.8 20.2
vertex 27 -24.8 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -24.7 19.8
vertex 1 -24.8 20.2
vertex 1 -24.7 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -24.7 19.8
vertex 1 -24.8 19.8
vertex 1 -24.8 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 27 -24.7 19.8
vertex 27 -24.8 20.2
vertex 27 -24.8 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 27 -24.7 19.8
vertex 27 -24.7 20.2
vertex 27 -24.8 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 -24.7 19.8
vertex 27 -24.7 20.2
vertex 27 -24.7 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 -24.7 19.8
vertex 1 -24.7 20.2
vertex 27 -24.7 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -24.8 19.8
vertex 27 -24.8 20.2
vertex 1 -24.8 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -24.8 19.8
vertex 27 -24.8 19.8
vertex 27 -24.8 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 1.6 -24.7 20.2
vertex 1.5 -24.7 20.7
vertex 1.5 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 1.5 -24.8 20.2
vertex 1.5 -24.7 20.7
vertex 1.5 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 1.5 -24.8 20.2
vertex 1.5 -24.7 20.7
vertex 1.5 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 1.5 -24.8 20.2
vertex 1.5 -24.7 20.7
vertex 1.4 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 1.4 -24.7 20.2
vertex 1.5 -24.7 20.7
vertex 1.5 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 1.5 -24.7 20.2
vertex 1.5 -24.7 20.7
vertex 1.5 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 1.5 -24.7 20.2
vertex 1.5 -24.7 20.7
vertex 1.5 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 1.5 -24.7 20.2
vertex 1.5 -24.7 20.7
vertex 1.6 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 2.8 -24.7 20.2
vertex 2.7 -24.7 20.7
vertex 2.7 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 2.7 -24.8 20.2
vertex 2.7 -24.7 20.7
vertex 2.7 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 2.7 -24.8 20.2
vertex 2.7 -24.7 20.7
vertex 2.7 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 2.7 -24.8 20.2
vertex 2.7 -24.7 20.7
vertex 2.6 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 2.6 -24.7 20.2
vertex 2.7 -24.7 20.7
vertex 2.7 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 2.7 -24.7 20.2
vertex 2.7 -24.7 20.7
vertex 2.7 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 2.7 -24.7 20.2
vertex 2.7 -24.7 20.7
vertex 2.7 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 2.7 -24.7 20.2
vertex 2.7 -24.7 20.7
vertex 2.8 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 4 -24.7 20.2
vertex 3.9 -24.7 20.7
vertex 3.9 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 3.9 -24.8 20.2
vertex 3.9 -24.7 20.7
vertex 3.9 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 3.9 -24.8 20.2
vertex 3.9 -24.7 20.7
vertex 3.9 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 3.9 -24.8 20.2
vertex 3.9 -24.7 20.7
vertex 3.8 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 3.8 -24.7 20.2
vertex 3.9 -24.7 20.7
vertex 3.9 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 3.9 -24.7 20.2
vertex 3.9 -24.7 20.7
vertex 3.9 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 3.9 -24.7 20.2
vertex 3.9 -24.7 20.7
vertex 3.9 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 3.9 -24.7 20.2
vertex 3.9 -24.7 20.7
vertex 4 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 5.2 -24.7 20.2
vertex 5.1 -24.7 20.7
vertex 5.1 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 5.1 -24.8 20.2
vertex 5.1 -24.7 20.7
vertex 5.1 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 5.1 -24.8 20.2
vertex 5.1 -24.7 20.7
vertex 5.1 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 5.1 -24.8 20.2
vertex 5.1 -24.7 20.7
vertex 5 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 5 -24.7 20.2
vertex 5.1 -24.7 20.7
vertex 5.1 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 5.1 -24.7 20.2
vertex 5.1 -24.7 20.7
vertex 5.1 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 5.1 -24.7 20.2
vertex 5.1 -24.7 20.7
vertex 5.1 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 5.1 -24.7 20.2
vertex 5.1 -24.7 20.7
vertex 5.2 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 6.4 -24.7 20.2
vertex 6.3 -24.7 20.7
vertex 6.3 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 6.3 -24.8 20.2
vertex 6.3 -24.7 20.7
vertex 6.3 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 6.3 -24.8 20.2
vertex 6.3 -24.7 20.7
vertex 6.3 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 6.3 -24.8 20.2
vertex 6.3 -24.7 20.7
vertex 6.2 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 6.2 -24.7 20.2
vertex 6.3 -24.7 20.7
vertex 6.3 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 6.3 -24.7 20.2
vertex 6.3 -24.7 20.7
vertex 6.3 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 6.3 -24.7 20.2
vertex 6.3 -24.7 20.7
vertex 6.3 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 6.3 -24.7 20.2
vertex 6.3 -24.7 20.7
vertex 6.4 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 7.6 -24.7 20.2
vertex 7.5 -24.7 20.7
vertex 7.5 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 7.5 -24.8 20.2
vertex 7.5 -24.7 20.7
vertex 7.5 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 7.5 -24.8 20.2
vertex 7.5 -24.7 20.7
vertex 7.5 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 7.5 -24.8 20.2
vertex 7.5 -24.7 20.7
vertex 7.4 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 7.4 -24.7 20.2
vertex 7.5 -24.7 20.7
vertex 7.5 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 7.5 -24.7 20.2
vertex 7.5 -24.7 20.7
vertex 7.5 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 7.5 -24.7 20.2
vertex 7.5 -24.7 20.7
vertex 7.5 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 7.5 -24.7 20.2
vertex 7.5 -24.7 20.7
vertex 7.6 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 8.8 -24.7 20.2
vertex 8.7 -24.7 20.7
vertex 8.7 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 8.7 -24.8 20.2
vertex 8.7 -24.7 20.7
vertex 8.7 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 8.7 -24.8 20.2
vertex 8.7 -24.7 20.7
vertex 8.7 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 8.7 -24.8 20.2
vertex 8.7 -24.7 20.7
vertex 8.6 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 8.6 -24.7 20.2
vertex 8.7 -24.7 20.7
vertex 8.7 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 8.7 -24.7 20.2
vertex 8.7 -24.7 20.7
vertex 8.7 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 8.7 -24.7 20.2
vertex 8.7 -24.7 20.7
vertex 8.7 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 8.7 -24.7 20.2
vertex 8.7 -24.7 20.7
vertex 8.8 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 10 -24.7 20.2
vertex 9.9 -24.7 20.7
vertex 9.9 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 9.9 -24.8 20.2
vertex 9.9 -24.7 20.7
vertex 9.9 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 9.9 -24.8 20.2
vertex 9.9 -24.7 20.7
vertex 9.9 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 9.9 -24.8 20.2
vertex 9.9 -24.7 20.7
vertex 9.8 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 9.8 -24.7 20.2
vertex 9.9 -24.7 20.7
vertex 9.9 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 9.9 -24.7 20.2
vertex 9.9 -24.7 20.7
vertex 9.9 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 9.9 -24.7 20.2
vertex 9.9 -24.7 20.7
vertex 9.9 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 9.9 -24.7 20.2
vertex 9.9 -24.7 20.7
vertex 10 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 11.2 -24.7 20.2
vertex 11.1 -24.7 20.7
vertex 11.1 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 11.1 -24.8 20.2
vertex 11.1 -24.7 20.7
vertex 11.1 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 11.1 -24.8 20.2
vertex 11.1 -24.7 20.7
vertex 11.1 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 11.1 -24.8 20.2
vertex 11.1 -24.7 20.7
vertex 11 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 11 -24.7 20.2
vertex 11.1 -24.7 20.7
vertex 11.1 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 11.1 -24.7 20.2
vertex 11.1 -24.7 20.7
vertex 11.1 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 11.1 -24.7 20.2
vertex 11.1 -24.7 20.7
vertex 11.1 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 11.1 -24.7 20.2
vertex 11.1 -24.7 20.7
vertex 11.2 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 12.4 -24.7 20.2
vertex 12.3 -24.7 20.7
vertex 12.3 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 12.3 -24.8 20.2
vertex 12.3 -24.7 20.7
vertex 12.3 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 12.3 -24.8 20.2
vertex 12.3 -24.7 20.7
vertex 12.3 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 12.3 -24.8 20.2
vertex 12.3 -24.7 20.7
vertex 12.2 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 12.2 -24.7 20.2
vertex 12.3 -24.7 20.7
vertex 12.3 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 12.3 -24.7 20.2
vertex 12.3 -24.7 20.7
vertex 12.3 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 12.3 -24.7 20.2
vertex 12.3 -24.7 20.7
vertex 12.3 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 12.3 -24.7 20.2
vertex 12.3 -24.7 20.7
vertex 12.4 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 13.6 -24.7 20.2
vertex 13.5 -24.7 20.7
vertex 13.5 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 13.5 -24.8 20.2
vertex 13.5 -24.7 20.7
vertex 13.5 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 13.5 -24.8 20.2
vertex 13.5 -24.7 20.7
vertex 13.5 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 13.5 -24.8 20.2
vertex 13.5 -24.7 20.7
vertex 13.4 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 13.4 -24.7 20.2
vertex 13.5 -24.7 20.7
vertex 13.5 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 13.5 -24.7 20.2
vertex 13.5 -24.7 20.7
vertex 13.5 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 13.5 -24.7 20.2
vertex 13.5 -24.7 20.7
vertex 13.5 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 13.5 -24.7 20.2
vertex 13.5 -24.7 20.7
vertex 13.6 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 14.8 -24.7 20.2
vertex 14.7 -24.7 20.7
vertex 14.7 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 14.7 -24.8 20.2
vertex 14.7 -24.7 20.7
vertex 14.7 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 14.7 -24.8 20.2
vertex 14.7 -24.7 20.7
vertex 14.7 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 14.7 -24.8 20.2
vertex 14.7 -24.7 20.7
vertex 14.6 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 14.6 -24.7 20.2
vertex 14.7 -24.7 20.7
vertex 14.7 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 14.7 -24.7 20.2
vertex 14.7 -24.7 20.7
vertex 14.7 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 14.7 -24.7 20.2
vertex 14.7 -24.7 20.7
vertex 14.7 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 14.7 -24.7 20.2
vertex 14.7 -24.7 20.7
vertex 14.8 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 16 -24.7 20.2
vertex 15.9 -24.7 20.7
vertex 15.9 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 15.9 -24.8 20.2
vertex 15.9 -24.7 20.7
vertex 15.9 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 15.9 -24.8 20.2
vertex 15.9 -24.7 20.7
vertex 15.9 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 15.9 -24.8 20.2
vertex 15.9 -24.7 20.7
vertex 15.8 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 15.8 -24.7 20.2
vertex 15.9 -24.7 20.7
vertex 15.9 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 15.9 -24.7 20.2
vertex 15.9 -24.7 20.7
vertex 15.9 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 15.9 -24.7 20.2
vertex 15.9 -24.7 20.7
vertex 15.9 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 15.9 -24.7 20.2
vertex 15.9 -24.7 20.7
vertex 16 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 17.2 -24.7 20.2
vertex 17.1 -24.7 20.7
vertex 17.1 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 17.1 -24.8 20.2
vertex 17.1 -24.7 20.7
vertex 17.1 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 17.1 -24.8 20.2
vertex 17.1 -24.7 20.7
vertex 17.1 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 17.1 -24.8 20.2
vertex 17.1 -24.7 20.7
vertex 17 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 17 -24.7 20.2
vertex 17.1 -24.7 20.7
vertex 17.1 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 17.1 -24.7 20.2
vertex 17.1 -24.7 20.7
vertex 17.1 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 17.1 -24.7 20.2
vertex 17.1 -24.7 20.7
vertex 17.1 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 17.1 -24.7 20.2
vertex 17.1 -24.7 20.7
vertex 17.2 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 18.4 -24.7 20.2
vertex 18.3 -24.7 20.7
vertex 18.3 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 18.3 -24.8 20.2
vertex 18.3 -24.7 20.7
vertex 18.3 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 18.3 -24.8 20.2
vertex 18.3 -24.7 20.7
vertex 18.3 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 18.3 -24.8 20.2
vertex 18.3 -24.7 20.7
vertex 18.2 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 18.2 -24.7 20.2
vertex 18.3 -24.7 20.7
vertex 18.3 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 18.3 -24.7 20.2
vertex 18.3 -24.7 20.7
vertex 18.3 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 18.3 -24.7 20.2
vertex 18.3 -24.7 20.7
vertex 18.3 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 18.3 -24.7 20.2
vertex 18.3 -24.7 20.7
vertex 18.4 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 19.6 -24.7 20.2
vertex 19.5 -24.7 20.7
vertex 19.5 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 19.5 -24.8 20.2
vertex 19.5 -24.7 20.7
vertex 19.5 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 19.5 -24.8 20.2
vertex 19.5 -24.7 20.7
vertex 19.5 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 19.5 -24.8 20.2
vertex 19.5 -24.7 20.7
vertex 19.4 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 19.4 -24.7 20.2
vertex 19.5 -24.7 20.7
vertex 19.5 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 19.5 -24.7 20.2
vertex 19.5 -24.7 20.7
vertex 19.5 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 19.5 -24.7 20.2
vertex 19.5 -24.7 20.7
vertex 19.5 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 19.5 -24.7 20.2
vertex 19.5 -24.7 20.7
vertex 19.6 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 20.8 -24.7 20.2
vertex 20.7 -24.7 20.7
vertex 20.7 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 20.7 -24.8 20.2
vertex 20.7 -24.7 20.7
vertex 20.7 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 20.7 -24.8 20.2
vertex 20.7 -24.7 20.7
vertex 20.7 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 20.7 -24.8 20.2
vertex 20.7 -24.7 20.7
vertex 20.6 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 20.6 -24.7 20.2
vertex 20.7 -24.7 20.7
vertex 20.7 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 20.7 -24.7 20.2
vertex 20.7 -24.7 20.7
vertex 20.7 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 20.7 -24.7 20.2
vertex 20.7 -24.7 20.7
vertex 20.7 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 20.7 -24.7 20.2
vertex 20.7 -24.7 20.7
vertex 20.8 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 22 -24.7 20.2
vertex 21.9 -24.7 20.7
vertex 21.9 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 21.9 -24.8 20.2
vertex 21.9 -24.7 20.7
vertex 21.9 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 21.9 -24.8 20.2
vertex 21.9 -24.7 20.7
vertex 21.9 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 21.9 -24.8 20.2
vertex 21.9 -24.7 20.7
vertex 21.8 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 21.8 -24.7 20.2
vertex 21.9 -24.7 20.7
vertex 21.9 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 21.9 -24.7 20.2
vertex 21.9 -24.7 20.7
vertex 21.9 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 21.9 -24.7 20.2
vertex 21.9 -24.7 20.7
vertex 21.9 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 21.9 -24.7 20.2
vertex 21.9 -24.7 20.7
vertex 22 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 23.2 -24.7 20.2
vertex 23.1 -24.7 20.7
vertex 23.1 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 23.1 -24.8 20.2
vertex 23.1 -24.7 20.7
vertex 23.1 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 23.1 -24.8 20.2
vertex 23.1 -24.7 20.7
vertex 23.1 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 23.1 -24.8 20.2
vertex 23.1 -24.7 20.7
vertex 23 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 23 -24.7 20.2
vertex 23.1 -24.7 20.7
vertex 23.1 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 23.1 -24.7 20.2
vertex 23.1 -24.7 20.7
vertex 23.1 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 23.1 -24.7 20.2
vertex 23.1 -24.7 20.7
vertex 23.1 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 23.1 -24.7 20.2
vertex 23.1 -24.7 20.7
vertex 23.2 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 24.4 -24.7 20.2
vertex 24.3 -24.7 20.7
vertex 24.3 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 24.3 -24.8 20.2
vertex 24.3 -24.7 20.7
vertex 24.3 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 24.3 -24.8 20.2
vertex 24.3 -24.7 20.7
vertex 24.3 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 24.3 -24.8 20.2
vertex 24.3 -24.7 20.7
vertex 24.2 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 24.2 -24.7 20.2
vertex 24.3 -24.7 20.7
vertex 24.3 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 24.3 -24.7 20.2
vertex 24.3 -24.7 20.7
vertex 24.3 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 24.3 -24.7 20.2
vertex 24.3 -24.7 20.7
vertex 24.3 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 24.3 -24.7 20.2
vertex 24.3 -24.7 20.7
vertex 24.4 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 25.6 -24.7 20.2
vertex 25.5 -24.7 20.7
vertex 25.5 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 25.5 -24.8 20.2
vertex 25.5 -24.7 20.7
vertex 25.5 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 25.5 -24.8 20.2
vertex 25.5 -24.7 20.7
vertex 25.5 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 25.5 -24.8 20.2
vertex 25.5 -24.7 20.7
vertex 25.4 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 25.4 -24.7 20.2
vertex 25.5 -24.7 20.7
vertex 25.5 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 25.5 -24.7 20.2
vertex 25.5 -24.7 20.7
vertex 25.5 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 25.5 -24.7 20.2
vertex 25.5 -24.7 20.7
vertex 25.5 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 25.5 -24.7 20.2
vertex 25.5 -24.7 20.7
vertex 25.6 -24.7 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 26.8 -24.7 20.2
vertex 26.7 -24.7 20.7
vertex 26.7 -24.8 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 26.7 -24.8 20.2
vertex 26.7 -24.7 20.7
vertex 26.7 -24.8 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 26.7 -24.8 20.2
vertex 26.7 -24.7 20.7
vertex 26.7 -24.8 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 26.7 -24.8 20.2
vertex 26.7 -24.7 20.7
vertex 26.6 -24.7 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 26.6 -24.7 20.2
vertex 26.7 -24.7 20.7
vertex 26.7 -24.7 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 26.7 -24.7 20.2
vertex 26.7 -24.7 20.7
vertex 26.7 -24.7 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 26.7 -24.7 20.2
vertex 26.7 -24.7 20.7
vertex 26.7 -24.7 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 26.7 -24.7 20.2
vertex 26.7 -24.7 20.7
vertex 26.8 -24.7 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -8 19.8
vertex 4.8 -24 19.8
vertex 4.8 -8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -8 19.8
vertex 0 -24 19.8
vertex 4.8 -24 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -8 18.7
vertex 0 -24 19.8
vertex 0 -8 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -8 18.7
vertex 0 -24 18.7
vertex 0 -24 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4.8 -8 18.7
vertex 4.8 -24 19.8
vertex 4.8 -24 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4.8 -8 18.7
vertex 4.8 -8 19.8
vertex 4.8 -24 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -8 18.7
vertex 4.8 -8 19.8
vertex 4.8 -8 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -8 18.7
vertex 0 -8 19.8
vertex 4.8 -8 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -24 18.7
vertex 4.8 -24 19.8
vertex 0 -24 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -24 18.7
vertex 4.8 -24 18.7
vertex 4.8 -24 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -15.9 20.2
vertex 3.8 -16.1 20.2
vertex 3.8 -15.9 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -15.9 20.2
vertex 1 -16.1 20.2
vertex 3.8 -16.1 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -15.9 19.8
vertex 1 -16.1 20.2
vertex 1 -15.9 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -15.9 19.8
vertex 1 -16.1 19.8
vertex 1 -16.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.8 -15.9 19.8
vertex 3.8 -16.1 20.2
vertex 3.8 -16.1 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.8 -15.9 19.8
vertex 3.8 -15.9 20.2
vertex 3.8 -16.1 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 -15.9 19.8
vertex 3.8 -15.9 20.2
vertex 3.8 -15.9 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 -15.9 19.8
vertex 1 -15.9 20.2
vertex 3.8 -15.9 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -16.1 19.8
vertex 3.8 -16.1 20.2
vertex 1 -16.1 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -16.1 19.8
vertex 3.8 -16.1 19.8
vertex 3.8 -16.1 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 1.6 -16 20.2
vertex 1.5 -16 20.7
vertex 1.5 -16 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 1.5 -16 20.2
vertex 1.5 -16 20.7
vertex 1.5 -16.1 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 1.5 -16.1 20.2
vertex 1.5 -16 20.7
vertex 1.5 -16 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 1.5 -16 20.2
vertex 1.5 -16 20.7
vertex 1.4 -16 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 1.4 -16 20.2
vertex 1.5 -16 20.7
vertex 1.5 -16 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 1.5 -16 20.2
vertex 1.5 -16 20.7
vertex 1.5 -15.9 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 1.5 -15.9 20.2
vertex 1.5 -16 20.7
vertex 1.5 -16 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 1.5 -16 20.2
vertex 1.5 -16 20.7
vertex 1.6 -16 20.2
endloop
endfacet
facet normal 0.9 -0.4 0.1
outer loop
vertex 2.8 -16 20.2
vertex 2.7 -16 20.7
vertex 2.7 -16 20.2
endloop
endfacet
facet normal 0.4 -0.9 0.1
outer loop
vertex 2.7 -16 20.2
vertex 2.7 -16 20.7
vertex 2.7 -16.1 20.2
endloop
endfacet
facet normal -0.4 -0.9 0.1
outer loop
vertex 2.7 -16.1 20.2
vertex 2.7 -16 20.7
vertex 2.7 -16 20.2
endloop
endfacet
facet normal -0.9 -0.4 0.1
outer loop
vertex 2.7 -16 20.2
vertex 2.7 -16 20.7
vertex 2.6 -16 20.2
endloop
endfacet
facet normal -0.9 0.4 0.1
outer loop
vertex 2.6 -16 20.2
vertex 2.7 -16 20.7
vertex 2.7 -16 20.2
endloop
endfacet
facet normal -0.4 0.9 0.1
outer loop
vertex 2.7 -16 20.2
vertex 2.7 -16 20.7
vertex 2.7 -15.9 20.2
endloop
endfacet
facet normal 0.4 0.9 0.1
outer loop
vertex 2.7 -15.9 20.2
vertex 2.7 -16 20.7
vertex 2.7 -16 20.2
endloop
endfacet
facet normal 0.9 0.4 0.1
outer loop
vertex 2.7 -16 20.2
vertex 2.7 -16 20.7
vertex 2.8 -16 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26.8 -8 19.8
vertex 28 -24 19.8
vertex 28 -8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26.8 -8 19.8
vertex 26.8 -24 19.8
vertex 28 -24 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 26.8 -8 18.7
vertex 26.8 -24 19.8
vertex 26.8 -8 19.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 26.8 -8 18.7
vertex 26.8 -24 18.7
vertex 26.8 -24 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -8 18.7
vertex 28 -24 19.8
vertex 28 -24 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -8 18.7
vertex 28 -8 19.8
vertex 28 -24 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 26.8 -8 18.7
vertex 28 -8 19.8
vertex 28 -8 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 26.8 -8 18.7
vertex 26.8 -8 19.8
vertex 28 -8 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 26.8 -24 18.7
vertex 28 -24 19.8
vertex 26.8 -24 19.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 26.8 -24 18.7
vertex 28 -24 18.7
vertex 28 -24 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 27.3 -15.9 20.2
vertex 27.5 -16.1 20.2
vertex 27.5 -15.9 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 27.3 -15.9 20.2
vertex 27.3 -16.1 20.2
vertex 27.5 -16.1 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 27.3 -15.9 19.8
vertex 27.3 -16.1 20.2
vertex 27.3 -15.9 20.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 27.3 -15.9 19.8
vertex 27.3 -16.1 19.8
vertex 27.3 -16.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 27.5 -15.9 19.8
vertex 27.5 -16.1 20.2
vertex 27.5 -16.1 19.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 27.5 -15.9 19.8
vertex 27.5 -15.9 20.2
vertex 27.5 -16.1 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 27.3 -15.9 19.8
vertex 27.5 -15.9 20.2
vertex 27.5 -15.9 19.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 27.3 -15.9 19.8
vertex 27.3 -15.9 20.2
vertex 27.5 -15.9 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 27.3 -16.1 19.8
vertex 27.5 -16.1 20.2
vertex 27.3 -16.1 20.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 27.3 -16.1 19.8
vertex 27.5 -16.1 19.8
vertex 27.5 -16.1 20.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9.5 -0.5 19
vertex 18.5 -3 19
vertex 18.5 -0.5 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9.5 -0.5 19
vertex 9.5 -3 19
vertex 18.5 -3 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9.5 -0.5 18.4
vertex 9.5 -3 19
vertex 9.5 -0.5 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9.5 -0.5 18.4
vertex 9.5 -3 18.4
vertex 9.5 -3 19
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 18.5 -0.5 18.4
vertex 18.5 -3 19
vertex 18.5 -3 18.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 18.5 -0.5 18.4
vertex 18.5 -0.5 19
vertex 18.5 -3 19
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.5 -0.5 18.4
vertex 18.5 -0.5 19
vertex 18.5 -0.5 18.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.5 -0.5 18.4
vertex 9.5 -0.5 19
vertex 18.5 -0.5 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9.5 -3 18.4
vertex 18.5 -3 19
vertex 9.5 -3 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9.5 -3 18.4
vertex 18.5 -3 18.4
vertex 18.5 -3 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77.5 -0.5 19
vertex 86.5 -3 19
vertex 86.5 -0.5 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77.5 -0.5 19
vertex 77.5 -3 19
vertex 86.5 -3 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77.5 -0.5 18.4
vertex 77.5 -3 19
vertex 77.5 -0.5 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77.5 -0.5 18.4
vertex 77.5 -3 18.4
vertex 77.5 -3 19
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 86.5 -0.5 18.4
vertex 86.5 -3 19
vertex 86.5 -3 18.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 86.5 -0.5 18.4
vertex 86.5 -0.5 19
vertex 86.5 -3 19
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 77.5 -0.5 18.4
vertex 86.5 -0.5 19
vertex 86.5 -0.5 18.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 77.5 -0.5 18.4
vertex 77.5 -0.5 19
vertex 86.5 -0.5 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77.5 -3 18.4
vertex 86.5 -3 19
vertex 77.5 -3 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77.5 -3 18.4
vertex 86.5 -3 18.4
vertex 86.5 -3 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7.5 -53 19
vertex 16.5 -55.5 19
vertex 16.5 -53 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7.5 -53 19
vertex 7.5 -55.5 19
vertex 16.5 -55.5 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7.5 -53 18.4
vertex 7.5 -55.5 19
vertex 7.5 -53 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7.5 -53 18.4
vertex 7.5 -55.5 18.4
vertex 7.5 -55.5 19
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 16.5 -53 18.4
vertex 16.5 -55.5 19
vertex 16.5 -55.5 18.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 16.5 -53 18.4
vertex 16.5 -53 19
vertex 16.5 -55.5 19
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.5 -53 18.4
vertex 16.5 -53 19
vertex 16.5 -53 18.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.5 -53 18.4
vertex 7.5 -53 19
vertex 16.5 -53 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7.5 -55.5 18.4
vertex 16.5 -55.5 19
vertex 7.5 -55.5 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7.5 -55.5 18.4
vertex 16.5 -55.5 18.4
vertex 16.5 -55.5 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 79.5 -53 19
vertex 88.5 -55.5 19
vertex 88.5 -53 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 79.5 -53 19
vertex 79.5 -55.5 19
vertex 88.5 -55.5 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 79.5 -53 18.4
vertex 79.5 -55.5 19
vertex 79.5 -53 19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 79.5 -53 18.4
vertex 79.5 -55.5 18.4
vertex 79.5 -55.5 19
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 88.5 -53 18.4
vertex 88.5 -55.5 19
vertex 88.5 -55.5 18.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 88.5 -53 18.4
vertex 88.5 -53 19
vertex 88.5 -55.5 19
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 79.5 -53 18.4
vertex 88.5 -53 19
vertex 88.5 -53 18.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 79.5 -53 18.4
vertex 79.5 -53 19
vertex 88.5 -53 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 79.5 -55.5 18.4
vertex 88.5 -55.5 19
vertex 79.5 -55.5 19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 79.5 -55.5 18.4
vertex 88.5 -55.5 18.4
vertex 88.5 -55.5 19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 -51.2 20.5
vertex 5 -52.8 20.5
vertex 5 -51.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 -51.2 20.5
vertex 3 -52.8 20.5
vertex 5 -52.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 -51.2 18.7
vertex 3 -52.8 20.5
vertex 3 -51.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 -51.2 18.7
vertex 3 -52.8 18.7
vertex 3 -52.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 -51.2 18.7
vertex 5 -52.8 20.5
vertex 5 -52.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 -51.2 18.7
vertex 5 -51.2 20.5
vertex 5 -52.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 -51.2 18.7
vertex 5 -51.2 20.5
vertex 5 -51.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 -51.2 18.7
vertex 3 -51.2 20.5
vertex 5 -51.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 -52.8 18.7
vertex 5 -52.8 20.5
vertex 3 -52.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 -52.8 18.7
vertex 5 -52.8 18.7
vertex 5 -52.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 4.6 -52.8 19.7
vertex 4.4 -53.2 19.8
vertex 4.4 -53.2 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 4.6 -52.8 19.7
vertex 4.6 -52.8 19.8
vertex 4.4 -53.2 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 4.4 -53.2 19.7
vertex 4 -53.4 19.8
vertex 4 -53.4 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 4.4 -53.2 19.7
vertex 4.4 -53.2 19.8
vertex 4 -53.4 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 4 -53.4 19.7
vertex 3.6 -53.2 19.8
vertex 3.6 -53.2 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 4 -53.4 19.7
vertex 4 -53.4 19.8
vertex 3.6 -53.2 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 3.6 -53.2 19.7
vertex 3.4 -52.8 19.8
vertex 3.4 -52.8 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 3.6 -53.2 19.7
vertex 3.6 -53.2 19.8
vertex 3.4 -52.8 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 3.4 -52.8 19.7
vertex 3.6 -52.4 19.8
vertex 3.6 -52.4 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 3.4 -52.8 19.7
vertex 3.4 -52.8 19.8
vertex 3.6 -52.4 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 3.6 -52.4 19.7
vertex 4 -52.2 19.8
vertex 4 -52.2 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 3.6 -52.4 19.7
vertex 3.6 -52.4 19.8
vertex 4 -52.2 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 4 -52.2 19.7
vertex 4.4 -52.4 19.8
vertex 4.4 -52.4 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 4 -52.2 19.7
vertex 4 -52.2 19.8
vertex 4.4 -52.4 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 4.4 -52.4 19.7
vertex 4.6 -52.8 19.8
vertex 4.6 -52.8 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 4.4 -52.4 19.7
vertex 4.4 -52.4 19.8
vertex 4.6 -52.8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.3 -52.8 20.4
vertex 4.7 -52.9 20.4
vertex 4.7 -52.8 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.3 -52.8 20.4
vertex 3.3 -52.9 20.4
vertex 4.7 -52.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.3 -52.8 20.2
vertex 3.3 -52.9 20.4
vertex 3.3 -52.8 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.3 -52.8 20.2
vertex 3.3 -52.9 20.2
vertex 3.3 -52.9 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4.7 -52.8 20.2
vertex 4.7 -52.9 20.4
vertex 4.7 -52.9 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4.7 -52.8 20.2
vertex 4.7 -52.8 20.4
vertex 4.7 -52.9 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 -52.8 20.2
vertex 4.7 -52.8 20.4
vertex 4.7 -52.8 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 -52.8 20.2
vertex 3.3 -52.8 20.4
vertex 4.7 -52.8 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.3 -52.9 20.2
vertex 4.7 -52.9 20.4
vertex 3.3 -52.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.3 -52.9 20.2
vertex 4.7 -52.9 20.2
vertex 4.7 -52.9 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 5.2 -52 20.4
vertex 4 -52 21.6
vertex 4.8 -52.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 4.8 -52.8 20.4
vertex 4 -52 21.6
vertex 4 -53.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 4 -53.2 20.4
vertex 4 -52 21.6
vertex 3.2 -52.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 3.2 -52.8 20.4
vertex 4 -52 21.6
vertex 2.8 -52 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 2.8 -52 20.4
vertex 4 -52 21.6
vertex 3.2 -51.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 3.2 -51.2 20.4
vertex 4 -52 21.6
vertex 4 -50.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 4 -50.8 20.4
vertex 4 -52 21.6
vertex 4.8 -51.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 4.8 -51.2 20.4
vertex 4 -52 21.6
vertex 5.2 -52 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 20 -51.2 20.5
vertex 22 -52.8 20.5
vertex 22 -51.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 20 -51.2 20.5
vertex 20 -52.8 20.5
vertex 22 -52.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 20 -51.2 18.7
vertex 20 -52.8 20.5
vertex 20 -51.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 20 -51.2 18.7
vertex 20 -52.8 18.7
vertex 20 -52.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -51.2 18.7
vertex 22 -52.8 20.5
vertex 22 -52.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 22 -51.2 18.7
vertex 22 -51.2 20.5
vertex 22 -52.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 20 -51.2 18.7
vertex 22 -51.2 20.5
vertex 22 -51.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 20 -51.2 18.7
vertex 20 -51.2 20.5
vertex 22 -51.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 20 -52.8 18.7
vertex 22 -52.8 20.5
vertex 20 -52.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 20 -52.8 18.7
vertex 22 -52.8 18.7
vertex 22 -52.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 21.6 -52.8 19.7
vertex 21.4 -53.2 19.8
vertex 21.4 -53.2 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 21.6 -52.8 19.7
vertex 21.6 -52.8 19.8
vertex 21.4 -53.2 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 21.4 -53.2 19.7
vertex 21 -53.4 19.8
vertex 21 -53.4 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 21.4 -53.2 19.7
vertex 21.4 -53.2 19.8
vertex 21 -53.4 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 21 -53.4 19.7
vertex 20.6 -53.2 19.8
vertex 20.6 -53.2 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 21 -53.4 19.7
vertex 21 -53.4 19.8
vertex 20.6 -53.2 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 20.6 -53.2 19.7
vertex 20.4 -52.8 19.8
vertex 20.4 -52.8 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 20.6 -53.2 19.7
vertex 20.6 -53.2 19.8
vertex 20.4 -52.8 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 20.4 -52.8 19.7
vertex 20.6 -52.4 19.8
vertex 20.6 -52.4 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 20.4 -52.8 19.7
vertex 20.4 -52.8 19.8
vertex 20.6 -52.4 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 20.6 -52.4 19.7
vertex 21 -52.2 19.8
vertex 21 -52.2 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 20.6 -52.4 19.7
vertex 20.6 -52.4 19.8
vertex 21 -52.2 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 21 -52.2 19.7
vertex 21.4 -52.4 19.8
vertex 21.4 -52.4 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 21 -52.2 19.7
vertex 21 -52.2 19.8
vertex 21.4 -52.4 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 21.4 -52.4 19.7
vertex 21.6 -52.8 19.8
vertex 21.6 -52.8 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 21.4 -52.4 19.7
vertex 21.4 -52.4 19.8
vertex 21.6 -52.8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 20.3 -52.8 20.4
vertex 21.7 -52.9 20.4
vertex 21.7 -52.8 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 20.3 -52.8 20.4
vertex 20.3 -52.9 20.4
vertex 21.7 -52.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 20.3 -52.8 20.2
vertex 20.3 -52.9 20.4
vertex 20.3 -52.8 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 20.3 -52.8 20.2
vertex 20.3 -52.9 20.2
vertex 20.3 -52.9 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21.7 -52.8 20.2
vertex 21.7 -52.9 20.4
vertex 21.7 -52.9 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21.7 -52.8 20.2
vertex 21.7 -52.8 20.4
vertex 21.7 -52.9 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 20.3 -52.8 20.2
vertex 21.7 -52.8 20.4
vertex 21.7 -52.8 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 20.3 -52.8 20.2
vertex 20.3 -52.8 20.4
vertex 21.7 -52.8 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 20.3 -52.9 20.2
vertex 21.7 -52.9 20.4
vertex 20.3 -52.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 20.3 -52.9 20.2
vertex 21.7 -52.9 20.2
vertex 21.7 -52.9 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 22.2 -52 20.4
vertex 21 -52 21.6
vertex 21.8 -52.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 21.8 -52.8 20.4
vertex 21 -52 21.6
vertex 21 -53.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 21 -53.2 20.4
vertex 21 -52 21.6
vertex 20.2 -52.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 20.2 -52.8 20.4
vertex 21 -52 21.6
vertex 19.8 -52 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 19.8 -52 20.4
vertex 21 -52 21.6
vertex 20.2 -51.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 20.2 -51.2 20.4
vertex 21 -52 21.6
vertex 21 -50.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 21 -50.8 20.4
vertex 21 -52 21.6
vertex 21.8 -51.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 21.8 -51.2 20.4
vertex 21 -52 21.6
vertex 22.2 -52 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 75 -51.2 20.5
vertex 77 -52.8 20.5
vertex 77 -51.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 75 -51.2 20.5
vertex 75 -52.8 20.5
vertex 77 -52.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 75 -51.2 18.7
vertex 75 -52.8 20.5
vertex 75 -51.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 75 -51.2 18.7
vertex 75 -52.8 18.7
vertex 75 -52.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 77 -51.2 18.7
vertex 77 -52.8 20.5
vertex 77 -52.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 77 -51.2 18.7
vertex 77 -51.2 20.5
vertex 77 -52.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 75 -51.2 18.7
vertex 77 -51.2 20.5
vertex 77 -51.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 75 -51.2 18.7
vertex 75 -51.2 20.5
vertex 77 -51.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 75 -52.8 18.7
vertex 77 -52.8 20.5
vertex 75 -52.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 75 -52.8 18.7
vertex 77 -52.8 18.7
vertex 77 -52.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 76.6 -52.8 19.7
vertex 76.4 -53.2 19.8
vertex 76.4 -53.2 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 76.6 -52.8 19.7
vertex 76.6 -52.8 19.8
vertex 76.4 -53.2 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 76.4 -53.2 19.7
vertex 76 -53.4 19.8
vertex 76 -53.4 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 76.4 -53.2 19.7
vertex 76.4 -53.2 19.8
vertex 76 -53.4 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 76 -53.4 19.7
vertex 75.6 -53.2 19.8
vertex 75.6 -53.2 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 76 -53.4 19.7
vertex 76 -53.4 19.8
vertex 75.6 -53.2 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 75.6 -53.2 19.7
vertex 75.4 -52.8 19.8
vertex 75.4 -52.8 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 75.6 -53.2 19.7
vertex 75.6 -53.2 19.8
vertex 75.4 -52.8 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 75.4 -52.8 19.7
vertex 75.6 -52.4 19.8
vertex 75.6 -52.4 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 75.4 -52.8 19.7
vertex 75.4 -52.8 19.8
vertex 75.6 -52.4 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 75.6 -52.4 19.7
vertex 76 -52.2 19.8
vertex 76 -52.2 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 75.6 -52.4 19.7
vertex 75.6 -52.4 19.8
vertex 76 -52.2 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 76 -52.2 19.7
vertex 76.4 -52.4 19.8
vertex 76.4 -52.4 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 76 -52.2 19.7
vertex 76 -52.2 19.8
vertex 76.4 -52.4 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 76.4 -52.4 19.7
vertex 76.6 -52.8 19.8
vertex 76.6 -52.8 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 76.4 -52.4 19.7
vertex 76.4 -52.4 19.8
vertex 76.6 -52.8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 75.3 -52.8 20.4
vertex 76.7 -52.9 20.4
vertex 76.7 -52.8 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 75.3 -52.8 20.4
vertex 75.3 -52.9 20.4
vertex 76.7 -52.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 75.3 -52.8 20.2
vertex 75.3 -52.9 20.4
vertex 75.3 -52.8 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 75.3 -52.8 20.2
vertex 75.3 -52.9 20.2
vertex 75.3 -52.9 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76.7 -52.8 20.2
vertex 76.7 -52.9 20.4
vertex 76.7 -52.9 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76.7 -52.8 20.2
vertex 76.7 -52.8 20.4
vertex 76.7 -52.9 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 75.3 -52.8 20.2
vertex 76.7 -52.8 20.4
vertex 76.7 -52.8 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 75.3 -52.8 20.2
vertex 75.3 -52.8 20.4
vertex 76.7 -52.8 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 75.3 -52.9 20.2
vertex 76.7 -52.9 20.4
vertex 75.3 -52.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 75.3 -52.9 20.2
vertex 76.7 -52.9 20.2
vertex 76.7 -52.9 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 77.2 -52 20.4
vertex 76 -52 21.6
vertex 76.8 -52.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 76.8 -52.8 20.4
vertex 76 -52 21.6
vertex 76 -53.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 76 -53.2 20.4
vertex 76 -52 21.6
vertex 75.2 -52.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 75.2 -52.8 20.4
vertex 76 -52 21.6
vertex 74.8 -52 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 74.8 -52 20.4
vertex 76 -52 21.6
vertex 75.2 -51.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 75.2 -51.2 20.4
vertex 76 -52 21.6
vertex 76 -50.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 76 -50.8 20.4
vertex 76 -52 21.6
vertex 76.8 -51.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 76.8 -51.2 20.4
vertex 76 -52 21.6
vertex 77.2 -52 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 91 -51.2 20.5
vertex 93 -52.8 20.5
vertex 93 -51.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 91 -51.2 20.5
vertex 91 -52.8 20.5
vertex 93 -52.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 91 -51.2 18.7
vertex 91 -52.8 20.5
vertex 91 -51.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 91 -51.2 18.7
vertex 91 -52.8 18.7
vertex 91 -52.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 93 -51.2 18.7
vertex 93 -52.8 20.5
vertex 93 -52.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 93 -51.2 18.7
vertex 93 -51.2 20.5
vertex 93 -52.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 91 -51.2 18.7
vertex 93 -51.2 20.5
vertex 93 -51.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 91 -51.2 18.7
vertex 91 -51.2 20.5
vertex 93 -51.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 91 -52.8 18.7
vertex 93 -52.8 20.5
vertex 91 -52.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 91 -52.8 18.7
vertex 93 -52.8 18.7
vertex 93 -52.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 92.6 -52.8 19.7
vertex 92.4 -53.2 19.8
vertex 92.4 -53.2 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 92.6 -52.8 19.7
vertex 92.6 -52.8 19.8
vertex 92.4 -53.2 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 92.4 -53.2 19.7
vertex 92 -53.4 19.8
vertex 92 -53.4 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 92.4 -53.2 19.7
vertex 92.4 -53.2 19.8
vertex 92 -53.4 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 92 -53.4 19.7
vertex 91.6 -53.2 19.8
vertex 91.6 -53.2 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 92 -53.4 19.7
vertex 92 -53.4 19.8
vertex 91.6 -53.2 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 91.6 -53.2 19.7
vertex 91.4 -52.8 19.8
vertex 91.4 -52.8 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 91.6 -53.2 19.7
vertex 91.6 -53.2 19.8
vertex 91.4 -52.8 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 91.4 -52.8 19.7
vertex 91.6 -52.4 19.8
vertex 91.6 -52.4 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 91.4 -52.8 19.7
vertex 91.4 -52.8 19.8
vertex 91.6 -52.4 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 91.6 -52.4 19.7
vertex 92 -52.2 19.8
vertex 92 -52.2 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 91.6 -52.4 19.7
vertex 91.6 -52.4 19.8
vertex 92 -52.2 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 92 -52.2 19.7
vertex 92.4 -52.4 19.8
vertex 92.4 -52.4 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 92 -52.2 19.7
vertex 92 -52.2 19.8
vertex 92.4 -52.4 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 92.4 -52.4 19.7
vertex 92.6 -52.8 19.8
vertex 92.6 -52.8 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 92.4 -52.4 19.7
vertex 92.4 -52.4 19.8
vertex 92.6 -52.8 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 91.3 -52.8 20.4
vertex 92.7 -52.9 20.4
vertex 92.7 -52.8 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 91.3 -52.8 20.4
vertex 91.3 -52.9 20.4
vertex 92.7 -52.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 91.3 -52.8 20.2
vertex 91.3 -52.9 20.4
vertex 91.3 -52.8 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 91.3 -52.8 20.2
vertex 91.3 -52.9 20.2
vertex 91.3 -52.9 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.7 -52.8 20.2
vertex 92.7 -52.9 20.4
vertex 92.7 -52.9 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92.7 -52.8 20.2
vertex 92.7 -52.8 20.4
vertex 92.7 -52.9 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 91.3 -52.8 20.2
vertex 92.7 -52.8 20.4
vertex 92.7 -52.8 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 91.3 -52.8 20.2
vertex 91.3 -52.8 20.4
vertex 92.7 -52.8 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 91.3 -52.9 20.2
vertex 92.7 -52.9 20.4
vertex 91.3 -52.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 91.3 -52.9 20.2
vertex 92.7 -52.9 20.2
vertex 92.7 -52.9 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 93.2 -52 20.4
vertex 92 -52 21.6
vertex 92.8 -52.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 92.8 -52.8 20.4
vertex 92 -52 21.6
vertex 92 -53.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 92 -53.2 20.4
vertex 92 -52 21.6
vertex 91.2 -52.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 91.2 -52.8 20.4
vertex 92 -52 21.6
vertex 90.8 -52 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 90.8 -52 20.4
vertex 92 -52 21.6
vertex 91.2 -51.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 91.2 -51.2 20.4
vertex 92 -52 21.6
vertex 92 -50.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 92 -50.8 20.4
vertex 92 -52 21.6
vertex 92.8 -51.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 92.8 -51.2 20.4
vertex 92 -52 21.6
vertex 93.2 -52 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -32.2 20.5
vertex 2 -33.8 20.5
vertex 2 -32.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -32.2 20.5
vertex 0 -33.8 20.5
vertex 2 -33.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -32.2 18.7
vertex 0 -33.8 20.5
vertex 0 -32.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -32.2 18.7
vertex 0 -33.8 18.7
vertex 0 -33.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -32.2 18.7
vertex 2 -33.8 20.5
vertex 2 -33.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -32.2 18.7
vertex 2 -32.2 20.5
vertex 2 -33.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -32.2 18.7
vertex 2 -32.2 20.5
vertex 2 -32.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -32.2 18.7
vertex 0 -32.2 20.5
vertex 2 -32.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -33.8 18.7
vertex 2 -33.8 20.5
vertex 0 -33.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -33.8 18.7
vertex 2 -33.8 18.7
vertex 2 -33.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 2.4 -33 19.7
vertex 2.2 -33.4 19.8
vertex 2.2 -33.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 2.4 -33 19.7
vertex 2.4 -33 19.8
vertex 2.2 -33.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.2 -33.4 19.7
vertex 1.8 -33.6 19.8
vertex 1.8 -33.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.2 -33.4 19.7
vertex 2.2 -33.4 19.8
vertex 1.8 -33.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1.8 -33.6 19.7
vertex 1.4 -33.4 19.8
vertex 1.4 -33.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1.8 -33.6 19.7
vertex 1.8 -33.6 19.8
vertex 1.4 -33.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 1.4 -33.4 19.7
vertex 1.2 -33 19.8
vertex 1.2 -33 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 1.4 -33.4 19.7
vertex 1.4 -33.4 19.8
vertex 1.2 -33 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 1.2 -33 19.7
vertex 1.4 -32.6 19.8
vertex 1.4 -32.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 1.2 -33 19.7
vertex 1.2 -33 19.8
vertex 1.4 -32.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 1.4 -32.6 19.7
vertex 1.8 -32.4 19.8
vertex 1.8 -32.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 1.4 -32.6 19.7
vertex 1.4 -32.6 19.8
vertex 1.8 -32.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1.8 -32.4 19.7
vertex 2.2 -32.6 19.8
vertex 2.2 -32.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1.8 -32.4 19.7
vertex 1.8 -32.4 19.8
vertex 2.2 -32.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.2 -32.6 19.7
vertex 2.4 -33 19.8
vertex 2.4 -33 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.2 -32.6 19.7
vertex 2.2 -32.6 19.8
vertex 2.4 -33 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -32.9 20.4
vertex 2.6 -33.1 20.4
vertex 2.6 -32.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -32.9 20.4
vertex 1.2 -33.1 20.4
vertex 2.6 -33.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -32.9 20.2
vertex 1.2 -33.1 20.4
vertex 1.2 -32.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -32.9 20.2
vertex 1.2 -33.1 20.2
vertex 1.2 -33.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.6 -32.9 20.2
vertex 2.6 -33.1 20.4
vertex 2.6 -33.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.6 -32.9 20.2
vertex 2.6 -32.9 20.4
vertex 2.6 -33.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -32.9 20.2
vertex 2.6 -32.9 20.4
vertex 2.6 -32.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -32.9 20.2
vertex 1.2 -32.9 20.4
vertex 2.6 -32.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -33.1 20.2
vertex 2.6 -33.1 20.4
vertex 1.2 -33.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -33.1 20.2
vertex 2.6 -33.1 20.2
vertex 2.6 -33.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 2.2 -33 20.4
vertex 1 -33 21.6
vertex 1.8 -33.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 1.8 -33.8 20.4
vertex 1 -33 21.6
vertex 1 -34.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 1 -34.2 20.4
vertex 1 -33 21.6
vertex 0.2 -33.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 0.2 -33.8 20.4
vertex 1 -33 21.6
vertex -0.2 -33 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex -0.2 -33 20.4
vertex 1 -33 21.6
vertex 0.2 -32.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 0.2 -32.2 20.4
vertex 1 -33 21.6
vertex 1 -31.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 1 -31.8 20.4
vertex 1 -33 21.6
vertex 1.8 -32.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 1.8 -32.2 20.4
vertex 1 -33 21.6
vertex 2.2 -33 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -40.2 20.5
vertex 2 -41.8 20.5
vertex 2 -40.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -40.2 20.5
vertex 0 -41.8 20.5
vertex 2 -41.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -40.2 18.7
vertex 0 -41.8 20.5
vertex 0 -40.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -40.2 18.7
vertex 0 -41.8 18.7
vertex 0 -41.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -40.2 18.7
vertex 2 -41.8 20.5
vertex 2 -41.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -40.2 18.7
vertex 2 -40.2 20.5
vertex 2 -41.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -40.2 18.7
vertex 2 -40.2 20.5
vertex 2 -40.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -40.2 18.7
vertex 0 -40.2 20.5
vertex 2 -40.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -41.8 18.7
vertex 2 -41.8 20.5
vertex 0 -41.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -41.8 18.7
vertex 2 -41.8 18.7
vertex 2 -41.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 2.4 -41 19.7
vertex 2.2 -41.4 19.8
vertex 2.2 -41.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 2.4 -41 19.7
vertex 2.4 -41 19.8
vertex 2.2 -41.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.2 -41.4 19.7
vertex 1.8 -41.6 19.8
vertex 1.8 -41.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.2 -41.4 19.7
vertex 2.2 -41.4 19.8
vertex 1.8 -41.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1.8 -41.6 19.7
vertex 1.4 -41.4 19.8
vertex 1.4 -41.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1.8 -41.6 19.7
vertex 1.8 -41.6 19.8
vertex 1.4 -41.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 1.4 -41.4 19.7
vertex 1.2 -41 19.8
vertex 1.2 -41 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 1.4 -41.4 19.7
vertex 1.4 -41.4 19.8
vertex 1.2 -41 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 1.2 -41 19.7
vertex 1.4 -40.6 19.8
vertex 1.4 -40.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 1.2 -41 19.7
vertex 1.2 -41 19.8
vertex 1.4 -40.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 1.4 -40.6 19.7
vertex 1.8 -40.4 19.8
vertex 1.8 -40.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 1.4 -40.6 19.7
vertex 1.4 -40.6 19.8
vertex 1.8 -40.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1.8 -40.4 19.7
vertex 2.2 -40.6 19.8
vertex 2.2 -40.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1.8 -40.4 19.7
vertex 1.8 -40.4 19.8
vertex 2.2 -40.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.2 -40.6 19.7
vertex 2.4 -41 19.8
vertex 2.4 -41 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.2 -40.6 19.7
vertex 2.2 -40.6 19.8
vertex 2.4 -41 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -40.9 20.4
vertex 2.6 -41.1 20.4
vertex 2.6 -40.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -40.9 20.4
vertex 1.2 -41.1 20.4
vertex 2.6 -41.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -40.9 20.2
vertex 1.2 -41.1 20.4
vertex 1.2 -40.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -40.9 20.2
vertex 1.2 -41.1 20.2
vertex 1.2 -41.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.6 -40.9 20.2
vertex 2.6 -41.1 20.4
vertex 2.6 -41.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.6 -40.9 20.2
vertex 2.6 -40.9 20.4
vertex 2.6 -41.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -40.9 20.2
vertex 2.6 -40.9 20.4
vertex 2.6 -40.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -40.9 20.2
vertex 1.2 -40.9 20.4
vertex 2.6 -40.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -41.1 20.2
vertex 2.6 -41.1 20.4
vertex 1.2 -41.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -41.1 20.2
vertex 2.6 -41.1 20.2
vertex 2.6 -41.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 2.2 -41 20.4
vertex 1 -41 21.6
vertex 1.8 -41.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 1.8 -41.8 20.4
vertex 1 -41 21.6
vertex 1 -42.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 1 -42.2 20.4
vertex 1 -41 21.6
vertex 0.2 -41.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 0.2 -41.8 20.4
vertex 1 -41 21.6
vertex -0.2 -41 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex -0.2 -41 20.4
vertex 1 -41 21.6
vertex 0.2 -40.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 0.2 -40.2 20.4
vertex 1 -41 21.6
vertex 1 -39.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 1 -39.8 20.4
vertex 1 -41 21.6
vertex 1.8 -40.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 1.8 -40.2 20.4
vertex 1 -41 21.6
vertex 2.2 -41 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -47.2 20.5
vertex 2 -48.8 20.5
vertex 2 -47.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -47.2 20.5
vertex 0 -48.8 20.5
vertex 2 -48.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -47.2 18.7
vertex 0 -48.8 20.5
vertex 0 -47.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -47.2 18.7
vertex 0 -48.8 18.7
vertex 0 -48.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -47.2 18.7
vertex 2 -48.8 20.5
vertex 2 -48.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -47.2 18.7
vertex 2 -47.2 20.5
vertex 2 -48.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -47.2 18.7
vertex 2 -47.2 20.5
vertex 2 -47.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 -47.2 18.7
vertex 0 -47.2 20.5
vertex 2 -47.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -48.8 18.7
vertex 2 -48.8 20.5
vertex 0 -48.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -48.8 18.7
vertex 2 -48.8 18.7
vertex 2 -48.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 2.4 -48 19.7
vertex 2.2 -48.4 19.8
vertex 2.2 -48.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 2.4 -48 19.7
vertex 2.4 -48 19.8
vertex 2.2 -48.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.2 -48.4 19.7
vertex 1.8 -48.6 19.8
vertex 1.8 -48.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 2.2 -48.4 19.7
vertex 2.2 -48.4 19.8
vertex 1.8 -48.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1.8 -48.6 19.7
vertex 1.4 -48.4 19.8
vertex 1.4 -48.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 1.8 -48.6 19.7
vertex 1.8 -48.6 19.8
vertex 1.4 -48.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 1.4 -48.4 19.7
vertex 1.2 -48 19.8
vertex 1.2 -48 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 1.4 -48.4 19.7
vertex 1.4 -48.4 19.8
vertex 1.2 -48 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 1.2 -48 19.7
vertex 1.4 -47.6 19.8
vertex 1.4 -47.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 1.2 -48 19.7
vertex 1.2 -48 19.8
vertex 1.4 -47.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 1.4 -47.6 19.7
vertex 1.8 -47.4 19.8
vertex 1.8 -47.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 1.4 -47.6 19.7
vertex 1.4 -47.6 19.8
vertex 1.8 -47.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1.8 -47.4 19.7
vertex 2.2 -47.6 19.8
vertex 2.2 -47.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 1.8 -47.4 19.7
vertex 1.8 -47.4 19.8
vertex 2.2 -47.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.2 -47.6 19.7
vertex 2.4 -48 19.8
vertex 2.4 -48 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 2.2 -47.6 19.7
vertex 2.2 -47.6 19.8
vertex 2.4 -48 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -47.9 20.4
vertex 2.6 -48.1 20.4
vertex 2.6 -47.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.2 -47.9 20.4
vertex 1.2 -48.1 20.4
vertex 2.6 -48.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -47.9 20.2
vertex 1.2 -48.1 20.4
vertex 1.2 -47.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.2 -47.9 20.2
vertex 1.2 -48.1 20.2
vertex 1.2 -48.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.6 -47.9 20.2
vertex 2.6 -48.1 20.4
vertex 2.6 -48.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.6 -47.9 20.2
vertex 2.6 -47.9 20.4
vertex 2.6 -48.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -47.9 20.2
vertex 2.6 -47.9 20.4
vertex 2.6 -47.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.2 -47.9 20.2
vertex 1.2 -47.9 20.4
vertex 2.6 -47.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -48.1 20.2
vertex 2.6 -48.1 20.4
vertex 1.2 -48.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.2 -48.1 20.2
vertex 2.6 -48.1 20.2
vertex 2.6 -48.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 2.2 -48 20.4
vertex 1 -48 21.6
vertex 1.8 -48.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 1.8 -48.8 20.4
vertex 1 -48 21.6
vertex 1 -49.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 1 -49.2 20.4
vertex 1 -48 21.6
vertex 0.2 -48.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 0.2 -48.8 20.4
vertex 1 -48 21.6
vertex -0.2 -48 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex -0.2 -48 20.4
vertex 1 -48 21.6
vertex 0.2 -47.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 0.2 -47.2 20.4
vertex 1 -48 21.6
vertex 1 -46.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 1 -46.8 20.4
vertex 1 -48 21.6
vertex 1.8 -47.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 1.8 -47.2 20.4
vertex 1 -48 21.6
vertex 2.2 -48 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -9.2 20.5
vertex 96 -10.8 20.5
vertex 96 -9.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -9.2 20.5
vertex 94 -10.8 20.5
vertex 96 -10.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -9.2 18.7
vertex 94 -10.8 20.5
vertex 94 -9.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -9.2 18.7
vertex 94 -10.8 18.7
vertex 94 -10.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -9.2 18.7
vertex 96 -10.8 20.5
vertex 96 -10.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -9.2 18.7
vertex 96 -9.2 20.5
vertex 96 -10.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -9.2 18.7
vertex 96 -9.2 20.5
vertex 96 -9.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -9.2 18.7
vertex 94 -9.2 20.5
vertex 96 -9.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -10.8 18.7
vertex 96 -10.8 20.5
vertex 94 -10.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -10.8 18.7
vertex 96 -10.8 18.7
vertex 96 -10.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -10 19.7
vertex 94.6 -10.4 19.8
vertex 94.6 -10.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -10 19.7
vertex 94.8 -10 19.8
vertex 94.6 -10.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -10.4 19.7
vertex 94.2 -10.6 19.8
vertex 94.2 -10.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -10.4 19.7
vertex 94.6 -10.4 19.8
vertex 94.2 -10.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -10.6 19.7
vertex 93.8 -10.4 19.8
vertex 93.8 -10.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -10.6 19.7
vertex 94.2 -10.6 19.8
vertex 93.8 -10.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -10.4 19.7
vertex 93.6 -10 19.8
vertex 93.6 -10 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -10.4 19.7
vertex 93.8 -10.4 19.8
vertex 93.6 -10 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -10 19.7
vertex 93.8 -9.6 19.8
vertex 93.8 -9.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -10 19.7
vertex 93.6 -10 19.8
vertex 93.8 -9.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -9.6 19.7
vertex 94.2 -9.4 19.8
vertex 94.2 -9.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -9.6 19.7
vertex 93.8 -9.6 19.8
vertex 94.2 -9.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -9.4 19.7
vertex 94.6 -9.6 19.8
vertex 94.6 -9.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -9.4 19.7
vertex 94.2 -9.4 19.8
vertex 94.6 -9.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -9.6 19.7
vertex 94.8 -10 19.8
vertex 94.8 -10 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -9.6 19.7
vertex 94.6 -9.6 19.8
vertex 94.8 -10 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -9.9 20.4
vertex 94.9 -10.1 20.4
vertex 94.9 -9.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -9.9 20.4
vertex 93.5 -10.1 20.4
vertex 94.9 -10.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -9.9 20.2
vertex 93.5 -10.1 20.4
vertex 93.5 -9.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -9.9 20.2
vertex 93.5 -10.1 20.2
vertex 93.5 -10.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -9.9 20.2
vertex 94.9 -10.1 20.4
vertex 94.9 -10.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -9.9 20.2
vertex 94.9 -9.9 20.4
vertex 94.9 -10.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -9.9 20.2
vertex 94.9 -9.9 20.4
vertex 94.9 -9.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -9.9 20.2
vertex 93.5 -9.9 20.4
vertex 94.9 -9.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -10.1 20.2
vertex 94.9 -10.1 20.4
vertex 93.5 -10.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -10.1 20.2
vertex 94.9 -10.1 20.2
vertex 94.9 -10.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 96.2 -10 20.4
vertex 95 -10 21.6
vertex 95.8 -10.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 95.8 -10.8 20.4
vertex 95 -10 21.6
vertex 95 -11.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 95 -11.2 20.4
vertex 95 -10 21.6
vertex 94.2 -10.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 94.2 -10.8 20.4
vertex 95 -10 21.6
vertex 93.8 -10 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 93.8 -10 20.4
vertex 95 -10 21.6
vertex 94.2 -9.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 94.2 -9.2 20.4
vertex 95 -10 21.6
vertex 95 -8.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 95 -8.8 20.4
vertex 95 -10 21.6
vertex 95.8 -9.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 95.8 -9.2 20.4
vertex 95 -10 21.6
vertex 96.2 -10 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -19.2 20.5
vertex 96 -20.8 20.5
vertex 96 -19.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -19.2 20.5
vertex 94 -20.8 20.5
vertex 96 -20.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -19.2 18.7
vertex 94 -20.8 20.5
vertex 94 -19.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -19.2 18.7
vertex 94 -20.8 18.7
vertex 94 -20.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -19.2 18.7
vertex 96 -20.8 20.5
vertex 96 -20.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -19.2 18.7
vertex 96 -19.2 20.5
vertex 96 -20.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -19.2 18.7
vertex 96 -19.2 20.5
vertex 96 -19.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -19.2 18.7
vertex 94 -19.2 20.5
vertex 96 -19.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -20.8 18.7
vertex 96 -20.8 20.5
vertex 94 -20.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -20.8 18.7
vertex 96 -20.8 18.7
vertex 96 -20.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -20 19.7
vertex 94.6 -20.4 19.8
vertex 94.6 -20.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -20 19.7
vertex 94.8 -20 19.8
vertex 94.6 -20.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -20.4 19.7
vertex 94.2 -20.6 19.8
vertex 94.2 -20.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -20.4 19.7
vertex 94.6 -20.4 19.8
vertex 94.2 -20.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -20.6 19.7
vertex 93.8 -20.4 19.8
vertex 93.8 -20.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -20.6 19.7
vertex 94.2 -20.6 19.8
vertex 93.8 -20.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -20.4 19.7
vertex 93.6 -20 19.8
vertex 93.6 -20 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -20.4 19.7
vertex 93.8 -20.4 19.8
vertex 93.6 -20 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -20 19.7
vertex 93.8 -19.6 19.8
vertex 93.8 -19.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -20 19.7
vertex 93.6 -20 19.8
vertex 93.8 -19.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -19.6 19.7
vertex 94.2 -19.4 19.8
vertex 94.2 -19.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -19.6 19.7
vertex 93.8 -19.6 19.8
vertex 94.2 -19.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -19.4 19.7
vertex 94.6 -19.6 19.8
vertex 94.6 -19.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -19.4 19.7
vertex 94.2 -19.4 19.8
vertex 94.6 -19.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -19.6 19.7
vertex 94.8 -20 19.8
vertex 94.8 -20 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -19.6 19.7
vertex 94.6 -19.6 19.8
vertex 94.8 -20 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -19.9 20.4
vertex 94.9 -20.1 20.4
vertex 94.9 -19.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -19.9 20.4
vertex 93.5 -20.1 20.4
vertex 94.9 -20.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -19.9 20.2
vertex 93.5 -20.1 20.4
vertex 93.5 -19.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -19.9 20.2
vertex 93.5 -20.1 20.2
vertex 93.5 -20.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -19.9 20.2
vertex 94.9 -20.1 20.4
vertex 94.9 -20.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -19.9 20.2
vertex 94.9 -19.9 20.4
vertex 94.9 -20.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -19.9 20.2
vertex 94.9 -19.9 20.4
vertex 94.9 -19.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -19.9 20.2
vertex 93.5 -19.9 20.4
vertex 94.9 -19.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -20.1 20.2
vertex 94.9 -20.1 20.4
vertex 93.5 -20.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -20.1 20.2
vertex 94.9 -20.1 20.2
vertex 94.9 -20.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 96.2 -20 20.4
vertex 95 -20 21.6
vertex 95.8 -20.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 95.8 -20.8 20.4
vertex 95 -20 21.6
vertex 95 -21.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 95 -21.2 20.4
vertex 95 -20 21.6
vertex 94.2 -20.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 94.2 -20.8 20.4
vertex 95 -20 21.6
vertex 93.8 -20 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 93.8 -20 20.4
vertex 95 -20 21.6
vertex 94.2 -19.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 94.2 -19.2 20.4
vertex 95 -20 21.6
vertex 95 -18.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 95 -18.8 20.4
vertex 95 -20 21.6
vertex 95.8 -19.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 95.8 -19.2 20.4
vertex 95 -20 21.6
vertex 96.2 -20 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -32.2 20.5
vertex 96 -33.8 20.5
vertex 96 -32.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -32.2 20.5
vertex 94 -33.8 20.5
vertex 96 -33.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -32.2 18.7
vertex 94 -33.8 20.5
vertex 94 -32.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -32.2 18.7
vertex 94 -33.8 18.7
vertex 94 -33.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -32.2 18.7
vertex 96 -33.8 20.5
vertex 96 -33.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -32.2 18.7
vertex 96 -32.2 20.5
vertex 96 -33.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -32.2 18.7
vertex 96 -32.2 20.5
vertex 96 -32.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -32.2 18.7
vertex 94 -32.2 20.5
vertex 96 -32.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -33.8 18.7
vertex 96 -33.8 20.5
vertex 94 -33.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -33.8 18.7
vertex 96 -33.8 18.7
vertex 96 -33.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -33 19.7
vertex 94.6 -33.4 19.8
vertex 94.6 -33.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -33 19.7
vertex 94.8 -33 19.8
vertex 94.6 -33.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -33.4 19.7
vertex 94.2 -33.6 19.8
vertex 94.2 -33.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -33.4 19.7
vertex 94.6 -33.4 19.8
vertex 94.2 -33.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -33.6 19.7
vertex 93.8 -33.4 19.8
vertex 93.8 -33.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -33.6 19.7
vertex 94.2 -33.6 19.8
vertex 93.8 -33.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -33.4 19.7
vertex 93.6 -33 19.8
vertex 93.6 -33 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -33.4 19.7
vertex 93.8 -33.4 19.8
vertex 93.6 -33 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -33 19.7
vertex 93.8 -32.6 19.8
vertex 93.8 -32.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -33 19.7
vertex 93.6 -33 19.8
vertex 93.8 -32.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -32.6 19.7
vertex 94.2 -32.4 19.8
vertex 94.2 -32.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -32.6 19.7
vertex 93.8 -32.6 19.8
vertex 94.2 -32.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -32.4 19.7
vertex 94.6 -32.6 19.8
vertex 94.6 -32.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -32.4 19.7
vertex 94.2 -32.4 19.8
vertex 94.6 -32.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -32.6 19.7
vertex 94.8 -33 19.8
vertex 94.8 -33 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -32.6 19.7
vertex 94.6 -32.6 19.8
vertex 94.8 -33 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -32.9 20.4
vertex 94.9 -33.1 20.4
vertex 94.9 -32.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -32.9 20.4
vertex 93.5 -33.1 20.4
vertex 94.9 -33.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -32.9 20.2
vertex 93.5 -33.1 20.4
vertex 93.5 -32.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -32.9 20.2
vertex 93.5 -33.1 20.2
vertex 93.5 -33.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -32.9 20.2
vertex 94.9 -33.1 20.4
vertex 94.9 -33.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -32.9 20.2
vertex 94.9 -32.9 20.4
vertex 94.9 -33.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -32.9 20.2
vertex 94.9 -32.9 20.4
vertex 94.9 -32.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -32.9 20.2
vertex 93.5 -32.9 20.4
vertex 94.9 -32.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -33.1 20.2
vertex 94.9 -33.1 20.4
vertex 93.5 -33.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -33.1 20.2
vertex 94.9 -33.1 20.2
vertex 94.9 -33.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 96.2 -33 20.4
vertex 95 -33 21.6
vertex 95.8 -33.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 95.8 -33.8 20.4
vertex 95 -33 21.6
vertex 95 -34.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 95 -34.2 20.4
vertex 95 -33 21.6
vertex 94.2 -33.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 94.2 -33.8 20.4
vertex 95 -33 21.6
vertex 93.8 -33 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 93.8 -33 20.4
vertex 95 -33 21.6
vertex 94.2 -32.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 94.2 -32.2 20.4
vertex 95 -33 21.6
vertex 95 -31.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 95 -31.8 20.4
vertex 95 -33 21.6
vertex 95.8 -32.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 95.8 -32.2 20.4
vertex 95 -33 21.6
vertex 96.2 -33 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -40.2 20.5
vertex 96 -41.8 20.5
vertex 96 -40.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -40.2 20.5
vertex 94 -41.8 20.5
vertex 96 -41.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -40.2 18.7
vertex 94 -41.8 20.5
vertex 94 -40.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -40.2 18.7
vertex 94 -41.8 18.7
vertex 94 -41.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -40.2 18.7
vertex 96 -41.8 20.5
vertex 96 -41.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -40.2 18.7
vertex 96 -40.2 20.5
vertex 96 -41.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -40.2 18.7
vertex 96 -40.2 20.5
vertex 96 -40.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -40.2 18.7
vertex 94 -40.2 20.5
vertex 96 -40.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -41.8 18.7
vertex 96 -41.8 20.5
vertex 94 -41.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -41.8 18.7
vertex 96 -41.8 18.7
vertex 96 -41.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -41 19.7
vertex 94.6 -41.4 19.8
vertex 94.6 -41.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -41 19.7
vertex 94.8 -41 19.8
vertex 94.6 -41.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -41.4 19.7
vertex 94.2 -41.6 19.8
vertex 94.2 -41.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -41.4 19.7
vertex 94.6 -41.4 19.8
vertex 94.2 -41.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -41.6 19.7
vertex 93.8 -41.4 19.8
vertex 93.8 -41.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -41.6 19.7
vertex 94.2 -41.6 19.8
vertex 93.8 -41.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -41.4 19.7
vertex 93.6 -41 19.8
vertex 93.6 -41 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -41.4 19.7
vertex 93.8 -41.4 19.8
vertex 93.6 -41 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -41 19.7
vertex 93.8 -40.6 19.8
vertex 93.8 -40.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -41 19.7
vertex 93.6 -41 19.8
vertex 93.8 -40.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -40.6 19.7
vertex 94.2 -40.4 19.8
vertex 94.2 -40.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -40.6 19.7
vertex 93.8 -40.6 19.8
vertex 94.2 -40.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -40.4 19.7
vertex 94.6 -40.6 19.8
vertex 94.6 -40.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -40.4 19.7
vertex 94.2 -40.4 19.8
vertex 94.6 -40.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -40.6 19.7
vertex 94.8 -41 19.8
vertex 94.8 -41 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -40.6 19.7
vertex 94.6 -40.6 19.8
vertex 94.8 -41 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -40.9 20.4
vertex 94.9 -41.1 20.4
vertex 94.9 -40.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -40.9 20.4
vertex 93.5 -41.1 20.4
vertex 94.9 -41.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -40.9 20.2
vertex 93.5 -41.1 20.4
vertex 93.5 -40.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -40.9 20.2
vertex 93.5 -41.1 20.2
vertex 93.5 -41.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -40.9 20.2
vertex 94.9 -41.1 20.4
vertex 94.9 -41.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -40.9 20.2
vertex 94.9 -40.9 20.4
vertex 94.9 -41.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -40.9 20.2
vertex 94.9 -40.9 20.4
vertex 94.9 -40.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -40.9 20.2
vertex 93.5 -40.9 20.4
vertex 94.9 -40.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -41.1 20.2
vertex 94.9 -41.1 20.4
vertex 93.5 -41.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -41.1 20.2
vertex 94.9 -41.1 20.2
vertex 94.9 -41.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 96.2 -41 20.4
vertex 95 -41 21.6
vertex 95.8 -41.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 95.8 -41.8 20.4
vertex 95 -41 21.6
vertex 95 -42.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 95 -42.2 20.4
vertex 95 -41 21.6
vertex 94.2 -41.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 94.2 -41.8 20.4
vertex 95 -41 21.6
vertex 93.8 -41 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 93.8 -41 20.4
vertex 95 -41 21.6
vertex 94.2 -40.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 94.2 -40.2 20.4
vertex 95 -41 21.6
vertex 95 -39.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 95 -39.8 20.4
vertex 95 -41 21.6
vertex 95.8 -40.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 95.8 -40.2 20.4
vertex 95 -41 21.6
vertex 96.2 -41 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -47.2 20.5
vertex 96 -48.8 20.5
vertex 96 -47.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -47.2 20.5
vertex 94 -48.8 20.5
vertex 96 -48.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -47.2 18.7
vertex 94 -48.8 20.5
vertex 94 -47.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 94 -47.2 18.7
vertex 94 -48.8 18.7
vertex 94 -48.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -47.2 18.7
vertex 96 -48.8 20.5
vertex 96 -48.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 96 -47.2 18.7
vertex 96 -47.2 20.5
vertex 96 -48.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -47.2 18.7
vertex 96 -47.2 20.5
vertex 96 -47.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 94 -47.2 18.7
vertex 94 -47.2 20.5
vertex 96 -47.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -48.8 18.7
vertex 96 -48.8 20.5
vertex 94 -48.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 94 -48.8 18.7
vertex 96 -48.8 18.7
vertex 96 -48.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -48 19.7
vertex 94.6 -48.4 19.8
vertex 94.6 -48.4 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 94.8 -48 19.7
vertex 94.8 -48 19.8
vertex 94.6 -48.4 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -48.4 19.7
vertex 94.2 -48.6 19.8
vertex 94.2 -48.6 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 94.6 -48.4 19.7
vertex 94.6 -48.4 19.8
vertex 94.2 -48.6 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -48.6 19.7
vertex 93.8 -48.4 19.8
vertex 93.8 -48.4 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 94.2 -48.6 19.7
vertex 94.2 -48.6 19.8
vertex 93.8 -48.4 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -48.4 19.7
vertex 93.6 -48 19.8
vertex 93.6 -48 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 93.8 -48.4 19.7
vertex 93.8 -48.4 19.8
vertex 93.6 -48 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -48 19.7
vertex 93.8 -47.6 19.8
vertex 93.8 -47.6 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 93.6 -48 19.7
vertex 93.6 -48 19.8
vertex 93.8 -47.6 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -47.6 19.7
vertex 94.2 -47.4 19.8
vertex 94.2 -47.4 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 93.8 -47.6 19.7
vertex 93.8 -47.6 19.8
vertex 94.2 -47.4 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -47.4 19.7
vertex 94.6 -47.6 19.8
vertex 94.6 -47.6 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 94.2 -47.4 19.7
vertex 94.2 -47.4 19.8
vertex 94.6 -47.6 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -47.6 19.7
vertex 94.8 -48 19.8
vertex 94.8 -48 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 94.6 -47.6 19.7
vertex 94.6 -47.6 19.8
vertex 94.8 -48 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -47.9 20.4
vertex 94.9 -48.1 20.4
vertex 94.9 -47.9 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 93.5 -47.9 20.4
vertex 93.5 -48.1 20.4
vertex 94.9 -48.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -47.9 20.2
vertex 93.5 -48.1 20.4
vertex 93.5 -47.9 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 93.5 -47.9 20.2
vertex 93.5 -48.1 20.2
vertex 93.5 -48.1 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -47.9 20.2
vertex 94.9 -48.1 20.4
vertex 94.9 -48.1 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 94.9 -47.9 20.2
vertex 94.9 -47.9 20.4
vertex 94.9 -48.1 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -47.9 20.2
vertex 94.9 -47.9 20.4
vertex 94.9 -47.9 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 93.5 -47.9 20.2
vertex 93.5 -47.9 20.4
vertex 94.9 -47.9 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -48.1 20.2
vertex 94.9 -48.1 20.4
vertex 93.5 -48.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 93.5 -48.1 20.2
vertex 94.9 -48.1 20.2
vertex 94.9 -48.1 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 96.2 -48 20.4
vertex 95 -48 21.6
vertex 95.8 -48.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 95.8 -48.8 20.4
vertex 95 -48 21.6
vertex 95 -49.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 95 -49.2 20.4
vertex 95 -48 21.6
vertex 94.2 -48.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 94.2 -48.8 20.4
vertex 95 -48 21.6
vertex 93.8 -48 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 93.8 -48 20.4
vertex 95 -48 21.6
vertex 94.2 -47.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 94.2 -47.2 20.4
vertex 95 -48 21.6
vertex 95 -46.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 95 -46.8 20.4
vertex 95 -48 21.6
vertex 95.8 -47.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 95.8 -47.2 20.4
vertex 95 -48 21.6
vertex 96.2 -48 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74 -3.2 20.5
vertex 76 -4.8 20.5
vertex 76 -3.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74 -3.2 20.5
vertex 74 -4.8 20.5
vertex 76 -4.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 74 -3.2 18.7
vertex 74 -4.8 20.5
vertex 74 -3.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 74 -3.2 18.7
vertex 74 -4.8 18.7
vertex 74 -4.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 -3.2 18.7
vertex 76 -4.8 20.5
vertex 76 -4.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 -3.2 18.7
vertex 76 -3.2 20.5
vertex 76 -4.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 74 -3.2 18.7
vertex 76 -3.2 20.5
vertex 76 -3.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 74 -3.2 18.7
vertex 74 -3.2 20.5
vertex 76 -3.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 74 -4.8 18.7
vertex 76 -4.8 20.5
vertex 74 -4.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 74 -4.8 18.7
vertex 76 -4.8 18.7
vertex 76 -4.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 75.6 -3.2 19.7
vertex 75.4 -3.6 19.8
vertex 75.4 -3.6 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 75.6 -3.2 19.7
vertex 75.6 -3.2 19.8
vertex 75.4 -3.6 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 75.4 -3.6 19.7
vertex 75 -3.8 19.8
vertex 75 -3.8 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 75.4 -3.6 19.7
vertex 75.4 -3.6 19.8
vertex 75 -3.8 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 75 -3.8 19.7
vertex 74.6 -3.6 19.8
vertex 74.6 -3.6 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 75 -3.8 19.7
vertex 75 -3.8 19.8
vertex 74.6 -3.6 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 74.6 -3.6 19.7
vertex 74.4 -3.2 19.8
vertex 74.4 -3.2 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 74.6 -3.6 19.7
vertex 74.6 -3.6 19.8
vertex 74.4 -3.2 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 74.4 -3.2 19.7
vertex 74.6 -2.8 19.8
vertex 74.6 -2.8 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 74.4 -3.2 19.7
vertex 74.4 -3.2 19.8
vertex 74.6 -2.8 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 74.6 -2.8 19.7
vertex 75 -2.6 19.8
vertex 75 -2.6 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 74.6 -2.8 19.7
vertex 74.6 -2.8 19.8
vertex 75 -2.6 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 75 -2.6 19.7
vertex 75.4 -2.8 19.8
vertex 75.4 -2.8 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 75 -2.6 19.7
vertex 75 -2.6 19.8
vertex 75.4 -2.8 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 75.4 -2.8 19.7
vertex 75.6 -3.2 19.8
vertex 75.6 -3.2 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 75.4 -2.8 19.7
vertex 75.4 -2.8 19.8
vertex 75.6 -3.2 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74.3 -3.1 20.4
vertex 75.7 -3.2 20.4
vertex 75.7 -3.1 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74.3 -3.1 20.4
vertex 74.3 -3.2 20.4
vertex 75.7 -3.2 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 74.3 -3.1 20.2
vertex 74.3 -3.2 20.4
vertex 74.3 -3.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 74.3 -3.1 20.2
vertex 74.3 -3.2 20.2
vertex 74.3 -3.2 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 75.7 -3.1 20.2
vertex 75.7 -3.2 20.4
vertex 75.7 -3.2 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 75.7 -3.1 20.2
vertex 75.7 -3.1 20.4
vertex 75.7 -3.2 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 74.3 -3.1 20.2
vertex 75.7 -3.1 20.4
vertex 75.7 -3.1 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 74.3 -3.1 20.2
vertex 74.3 -3.1 20.4
vertex 75.7 -3.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 74.3 -3.2 20.2
vertex 75.7 -3.2 20.4
vertex 74.3 -3.2 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 74.3 -3.2 20.2
vertex 75.7 -3.2 20.2
vertex 75.7 -3.2 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 76.2 -4 20.4
vertex 75 -4 21.6
vertex 75.8 -4.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 75.8 -4.8 20.4
vertex 75 -4 21.6
vertex 75 -5.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 75 -5.2 20.4
vertex 75 -4 21.6
vertex 74.2 -4.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 74.2 -4.8 20.4
vertex 75 -4 21.6
vertex 73.8 -4 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 73.8 -4 20.4
vertex 75 -4 21.6
vertex 74.2 -3.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 74.2 -3.2 20.4
vertex 75 -4 21.6
vertex 75 -2.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 75 -2.8 20.4
vertex 75 -4 21.6
vertex 75.8 -3.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 75.8 -3.2 20.4
vertex 75 -4 21.6
vertex 76.2 -4 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90 -3.2 20.5
vertex 92 -4.8 20.5
vertex 92 -3.2 20.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90 -3.2 20.5
vertex 90 -4.8 20.5
vertex 92 -4.8 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 90 -3.2 18.7
vertex 90 -4.8 20.5
vertex 90 -3.2 20.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 90 -3.2 18.7
vertex 90 -4.8 18.7
vertex 90 -4.8 20.5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92 -3.2 18.7
vertex 92 -4.8 20.5
vertex 92 -4.8 18.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 92 -3.2 18.7
vertex 92 -3.2 20.5
vertex 92 -4.8 20.5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 90 -3.2 18.7
vertex 92 -3.2 20.5
vertex 92 -3.2 18.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 90 -3.2 18.7
vertex 90 -3.2 20.5
vertex 92 -3.2 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 90 -4.8 18.7
vertex 92 -4.8 20.5
vertex 90 -4.8 20.5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 90 -4.8 18.7
vertex 92 -4.8 18.7
vertex 92 -4.8 20.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 91.6 -3.2 19.7
vertex 91.4 -3.6 19.8
vertex 91.4 -3.6 19.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 91.6 -3.2 19.7
vertex 91.6 -3.2 19.8
vertex 91.4 -3.6 19.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 91.4 -3.6 19.7
vertex 91 -3.8 19.8
vertex 91 -3.8 19.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 91.4 -3.6 19.7
vertex 91.4 -3.6 19.8
vertex 91 -3.8 19.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 91 -3.8 19.7
vertex 90.6 -3.6 19.8
vertex 90.6 -3.6 19.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 91 -3.8 19.7
vertex 91 -3.8 19.8
vertex 90.6 -3.6 19.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 90.6 -3.6 19.7
vertex 90.4 -3.2 19.8
vertex 90.4 -3.2 19.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 90.6 -3.6 19.7
vertex 90.6 -3.6 19.8
vertex 90.4 -3.2 19.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 90.4 -3.2 19.7
vertex 90.6 -2.8 19.8
vertex 90.6 -2.8 19.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 90.4 -3.2 19.7
vertex 90.4 -3.2 19.8
vertex 90.6 -2.8 19.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 90.6 -2.8 19.7
vertex 91 -2.6 19.8
vertex 91 -2.6 19.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 90.6 -2.8 19.7
vertex 90.6 -2.8 19.8
vertex 91 -2.6 19.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 91 -2.6 19.7
vertex 91.4 -2.8 19.8
vertex 91.4 -2.8 19.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 91 -2.6 19.7
vertex 91 -2.6 19.8
vertex 91.4 -2.8 19.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 91.4 -2.8 19.7
vertex 91.6 -3.2 19.8
vertex 91.6 -3.2 19.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 91.4 -2.8 19.7
vertex 91.4 -2.8 19.8
vertex 91.6 -3.2 19.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90.3 -3.1 20.4
vertex 91.7 -3.2 20.4
vertex 91.7 -3.1 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90.3 -3.1 20.4
vertex 90.3 -3.2 20.4
vertex 91.7 -3.2 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 90.3 -3.1 20.2
vertex 90.3 -3.2 20.4
vertex 90.3 -3.1 20.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 90.3 -3.1 20.2
vertex 90.3 -3.2 20.2
vertex 90.3 -3.2 20.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 91.7 -3.1 20.2
vertex 91.7 -3.2 20.4
vertex 91.7 -3.2 20.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 91.7 -3.1 20.2
vertex 91.7 -3.1 20.4
vertex 91.7 -3.2 20.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 90.3 -3.1 20.2
vertex 91.7 -3.1 20.4
vertex 91.7 -3.1 20.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 90.3 -3.1 20.2
vertex 90.3 -3.1 20.4
vertex 91.7 -3.1 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 90.3 -3.2 20.2
vertex 91.7 -3.2 20.4
vertex 90.3 -3.2 20.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 90.3 -3.2 20.2
vertex 91.7 -3.2 20.2
vertex 91.7 -3.2 20.4
endloop
endfacet
facet normal 0.7 -0.3 0.7
outer loop
vertex 92.2 -4 20.4
vertex 91 -4 21.6
vertex 91.8 -4.8 20.4
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 91.8 -4.8 20.4
vertex 91 -4 21.6
vertex 91 -5.2 20.4
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 91 -5.2 20.4
vertex 91 -4 21.6
vertex 90.2 -4.8 20.4
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 90.2 -4.8 20.4
vertex 91 -4 21.6
vertex 89.8 -4 20.4
endloop
endfacet
facet normal -0.7 0.3 0.7
outer loop
vertex 89.8 -4 20.4
vertex 91 -4 21.6
vertex 90.2 -3.2 20.4
endloop
endfacet
facet normal -0.3 0.7 0.7
outer loop
vertex 90.2 -3.2 20.4
vertex 91 -4 21.6
vertex 91 -2.8 20.4
endloop
endfacet
facet normal 0.3 0.7 0.7
outer loop
vertex 91 -2.8 20.4
vertex 91 -4 21.6
vertex 91.8 -3.2 20.4
endloop
endfacet
facet normal 0.7 0.3 0.7
outer loop
vertex 91.8 -3.2 20.4
vertex 91 -4 21.6
vertex 92.2 -4 20.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.1 -30.3 22.2
vertex 28.5 -40.6 22.2
vertex 28.5 -30.3 22.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.1 -30.3 22.2
vertex 23.1 -40.6 22.2
vertex 28.5 -40.6 22.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.1 -30.3 22
vertex 23.1 -40.6 22.2
vertex 23.1 -30.3 22.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.1 -30.3 22
vertex 23.1 -40.6 22
vertex 23.1 -40.6 22.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28.5 -30.3 22
vertex 28.5 -40.6 22.2
vertex 28.5 -40.6 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28.5 -30.3 22
vertex 28.5 -30.3 22.2
vertex 28.5 -40.6 22.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.1 -30.3 22
vertex 28.5 -30.3 22.2
vertex 28.5 -30.3 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.1 -30.3 22
vertex 23.1 -30.3 22.2
vertex 28.5 -30.3 22.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.1 -40.6 22
vertex 28.5 -40.6 22.2
vertex 23.1 -40.6 22.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.1 -40.6 22
vertex 28.5 -40.6 22
vertex 28.5 -40.6 22.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.2 -30.2 22
vertex 23.5 -30.5 22
vertex 23.5 -30.2 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.2 -30.2 22
vertex 23.2 -30.5 22
vertex 23.5 -30.5 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.2 -30.2 20.1
vertex 23.2 -30.5 22
vertex 23.2 -30.2 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.2 -30.2 20.1
vertex 23.2 -30.5 20.1
vertex 23.2 -30.5 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.5 -30.2 20.1
vertex 23.5 -30.5 22
vertex 23.5 -30.5 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.5 -30.2 20.1
vertex 23.5 -30.2 22
vertex 23.5 -30.5 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.2 -30.2 20.1
vertex 23.5 -30.2 22
vertex 23.5 -30.2 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.2 -30.2 20.1
vertex 23.2 -30.2 22
vertex 23.5 -30.2 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.2 -30.5 20.1
vertex 23.5 -30.5 22
vertex 23.2 -30.5 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.2 -30.5 20.1
vertex 23.5 -30.5 20.1
vertex 23.5 -30.5 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 -30.2 22
vertex 28.3 -30.5 22
vertex 28.3 -30.2 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 -30.2 22
vertex 28 -30.5 22
vertex 28.3 -30.5 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 -30.2 20.1
vertex 28 -30.5 22
vertex 28 -30.2 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 -30.2 20.1
vertex 28 -30.5 20.1
vertex 28 -30.5 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28.3 -30.2 20.1
vertex 28.3 -30.5 22
vertex 28.3 -30.5 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28.3 -30.2 20.1
vertex 28.3 -30.2 22
vertex 28.3 -30.5 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 -30.2 20.1
vertex 28.3 -30.2 22
vertex 28.3 -30.2 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 -30.2 20.1
vertex 28 -30.2 22
vertex 28.3 -30.2 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -30.5 20.1
vertex 28.3 -30.5 22
vertex 28 -30.5 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -30.5 20.1
vertex 28.3 -30.5 20.1
vertex 28.3 -30.5 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.2 -40.1 22
vertex 23.5 -40.4 22
vertex 23.5 -40.1 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 23.2 -40.1 22
vertex 23.2 -40.4 22
vertex 23.5 -40.4 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.2 -40.1 20.1
vertex 23.2 -40.4 22
vertex 23.2 -40.1 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 23.2 -40.1 20.1
vertex 23.2 -40.4 20.1
vertex 23.2 -40.4 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.5 -40.1 20.1
vertex 23.5 -40.4 22
vertex 23.5 -40.4 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.5 -40.1 20.1
vertex 23.5 -40.1 22
vertex 23.5 -40.4 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.2 -40.1 20.1
vertex 23.5 -40.1 22
vertex 23.5 -40.1 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.2 -40.1 20.1
vertex 23.2 -40.1 22
vertex 23.5 -40.1 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.2 -40.4 20.1
vertex 23.5 -40.4 22
vertex 23.2 -40.4 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 23.2 -40.4 20.1
vertex 23.5 -40.4 20.1
vertex 23.5 -40.4 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 -40.1 22
vertex 28.3 -40.4 22
vertex 28.3 -40.1 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 -40.1 22
vertex 28 -40.4 22
vertex 28.3 -40.4 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 -40.1 20.1
vertex 28 -40.4 22
vertex 28 -40.1 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 -40.1 20.1
vertex 28 -40.4 20.1
vertex 28 -40.4 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28.3 -40.1 20.1
vertex 28.3 -40.4 22
vertex 28.3 -40.4 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28.3 -40.1 20.1
vertex 28.3 -40.1 22
vertex 28.3 -40.4 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 -40.1 20.1
vertex 28.3 -40.1 22
vertex 28.3 -40.1 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 -40.1 20.1
vertex 28 -40.1 22
vertex 28.3 -40.1 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -40.4 20.1
vertex 28.3 -40.4 22
vertex 28 -40.4 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -40.4 20.1
vertex 28.3 -40.4 20.1
vertex 28.3 -40.4 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 67.6 -30.3 22.2
vertex 73 -40.6 22.2
vertex 73 -30.3 22.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 67.6 -30.3 22.2
vertex 67.6 -40.6 22.2
vertex 73 -40.6 22.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 67.6 -30.3 22
vertex 67.6 -40.6 22.2
vertex 67.6 -30.3 22.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 67.6 -30.3 22
vertex 67.6 -40.6 22
vertex 67.6 -40.6 22.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 73 -30.3 22
vertex 73 -40.6 22.2
vertex 73 -40.6 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 73 -30.3 22
vertex 73 -30.3 22.2
vertex 73 -40.6 22.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 67.6 -30.3 22
vertex 73 -30.3 22.2
vertex 73 -30.3 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 67.6 -30.3 22
vertex 67.6 -30.3 22.2
vertex 73 -30.3 22.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 67.6 -40.6 22
vertex 73 -40.6 22.2
vertex 67.6 -40.6 22.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 67.6 -40.6 22
vertex 73 -40.6 22
vertex 73 -40.6 22.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 67.7 -30.2 22
vertex 68 -30.5 22
vertex 68 -30.2 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 67.7 -30.2 22
vertex 67.7 -30.5 22
vertex 68 -30.5 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 67.7 -30.2 20.1
vertex 67.7 -30.5 22
vertex 67.7 -30.2 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 67.7 -30.2 20.1
vertex 67.7 -30.5 20.1
vertex 67.7 -30.5 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 -30.2 20.1
vertex 68 -30.5 22
vertex 68 -30.5 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 -30.2 20.1
vertex 68 -30.2 22
vertex 68 -30.5 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 67.7 -30.2 20.1
vertex 68 -30.2 22
vertex 68 -30.2 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 67.7 -30.2 20.1
vertex 67.7 -30.2 22
vertex 68 -30.2 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 67.7 -30.5 20.1
vertex 68 -30.5 22
vertex 67.7 -30.5 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 67.7 -30.5 20.1
vertex 68 -30.5 20.1
vertex 68 -30.5 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 72.5 -30.2 22
vertex 72.8 -30.5 22
vertex 72.8 -30.2 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 72.5 -30.2 22
vertex 72.5 -30.5 22
vertex 72.8 -30.5 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 72.5 -30.2 20.1
vertex 72.5 -30.5 22
vertex 72.5 -30.2 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 72.5 -30.2 20.1
vertex 72.5 -30.5 20.1
vertex 72.5 -30.5 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 72.8 -30.2 20.1
vertex 72.8 -30.5 22
vertex 72.8 -30.5 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 72.8 -30.2 20.1
vertex 72.8 -30.2 22
vertex 72.8 -30.5 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 72.5 -30.2 20.1
vertex 72.8 -30.2 22
vertex 72.8 -30.2 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 72.5 -30.2 20.1
vertex 72.5 -30.2 22
vertex 72.8 -30.2 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 72.5 -30.5 20.1
vertex 72.8 -30.5 22
vertex 72.5 -30.5 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 72.5 -30.5 20.1
vertex 72.8 -30.5 20.1
vertex 72.8 -30.5 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 67.7 -40.1 22
vertex 68 -40.4 22
vertex 68 -40.1 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 67.7 -40.1 22
vertex 67.7 -40.4 22
vertex 68 -40.4 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 67.7 -40.1 20.1
vertex 67.7 -40.4 22
vertex 67.7 -40.1 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 67.7 -40.1 20.1
vertex 67.7 -40.4 20.1
vertex 67.7 -40.4 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 -40.1 20.1
vertex 68 -40.4 22
vertex 68 -40.4 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 68 -40.1 20.1
vertex 68 -40.1 22
vertex 68 -40.4 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 67.7 -40.1 20.1
vertex 68 -40.1 22
vertex 68 -40.1 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 67.7 -40.1 20.1
vertex 67.7 -40.1 22
vertex 68 -40.1 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 67.7 -40.4 20.1
vertex 68 -40.4 22
vertex 67.7 -40.4 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 67.7 -40.4 20.1
vertex 68 -40.4 20.1
vertex 68 -40.4 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 72.5 -40.1 22
vertex 72.8 -40.4 22
vertex 72.8 -40.1 22
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 72.5 -40.1 22
vertex 72.5 -40.4 22
vertex 72.8 -40.4 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 72.5 -40.1 20.1
vertex 72.5 -40.4 22
vertex 72.5 -40.1 22
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 72.5 -40.1 20.1
vertex 72.5 -40.4 20.1
vertex 72.5 -40.4 22
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 72.8 -40.1 20.1
vertex 72.8 -40.4 22
vertex 72.8 -40.4 20.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 72.8 -40.1 20.1
vertex 72.8 -40.1 22
vertex 72.8 -40.4 22
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 72.5 -40.1 20.1
vertex 72.8 -40.1 22
vertex 72.8 -40.1 20.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 72.5 -40.1 20.1
vertex 72.5 -40.1 22
vertex 72.8 -40.1 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 72.5 -40.4 20.1
vertex 72.8 -40.4 22
vertex 72.5 -40.4 22
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 72.5 -40.4 20.1
vertex 72.8 -40.4 20.1
vertex 72.8 -40.4 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -2.4 -0.3
vertex 1.1 -4.1 2
vertex 1.1 -4.1 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -2.4 -0.3
vertex 1.8 -2.4 2
vertex 1.1 -4.1 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -4.1 -0.3
vertex -0.6 -4.8 2
vertex -0.6 -4.8 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -4.1 -0.3
vertex 1.1 -4.1 2
vertex -0.6 -4.8 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.8 -0.3
vertex -2.3 -4.1 2
vertex -2.3 -4.1 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.8 -0.3
vertex -0.6 -4.8 2
vertex -2.3 -4.1 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -4.1 -0.3
vertex -3 -2.4 2
vertex -3 -2.4 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -4.1 -0.3
vertex -2.3 -4.1 2
vertex -3 -2.4 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -2.4 -0.3
vertex -2.3 -0.7 2
vertex -2.3 -0.7 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -2.4 -0.3
vertex -3 -2.4 2
vertex -2.3 -0.7 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -0.7 -0.3
vertex -0.6 0 2
vertex -0.6 0 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -0.7 -0.3
vertex -2.3 -0.7 2
vertex -0.6 0 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 0 -0.3
vertex 1.1 -0.7 2
vertex 1.1 -0.7 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 0 -0.3
vertex -0.6 0 2
vertex 1.1 -0.7 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -0.7 -0.3
vertex 1.8 -2.4 2
vertex 1.8 -2.4 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -0.7 -0.3
vertex 1.1 -0.7 2
vertex 1.8 -2.4 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.5 -2.4 -0.3
vertex 0.9 -3.9 22.3
vertex 0.9 -3.9 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.5 -2.4 -0.3
vertex 1.5 -2.4 22.3
vertex 0.9 -3.9 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -3.9 -0.3
vertex -0.6 -4.5 22.3
vertex -0.6 -4.5 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -3.9 -0.3
vertex 0.9 -3.9 22.3
vertex -0.6 -4.5 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.5 -0.3
vertex -2.1 -3.9 22.3
vertex -2.1 -3.9 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.5 -0.3
vertex -0.6 -4.5 22.3
vertex -2.1 -3.9 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -3.9 -0.3
vertex -2.7 -2.4 22.3
vertex -2.7 -2.4 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -3.9 -0.3
vertex -2.1 -3.9 22.3
vertex -2.7 -2.4 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.7 -2.4 -0.3
vertex -2.1 -0.9 22.3
vertex -2.1 -0.9 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.7 -2.4 -0.3
vertex -2.7 -2.4 22.3
vertex -2.1 -0.9 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -0.9 -0.3
vertex -0.6 -0.3 22.3
vertex -0.6 -0.3 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -0.9 -0.3
vertex -2.1 -0.9 22.3
vertex -0.6 -0.3 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.3 -0.3
vertex 0.9 -0.9 22.3
vertex 0.9 -0.9 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.3 -0.3
vertex -0.6 -0.3 22.3
vertex 0.9 -0.9 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -0.9 -0.3
vertex 1.5 -2.4 22.3
vertex 1.5 -2.4 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -0.9 -0.3
vertex 0.9 -0.9 22.3
vertex 1.5 -2.4 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 1.9
vertex 1 -4 2.2
vertex 1 -4 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 1.9
vertex 1.7 -2.4 2.2
vertex 1 -4 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 1.9
vertex -0.6 -4.7 2.2
vertex -0.6 -4.7 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 1.9
vertex 1 -4 2.2
vertex -0.6 -4.7 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 1.9
vertex -2.2 -4 2.2
vertex -2.2 -4 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 1.9
vertex -0.6 -4.7 2.2
vertex -2.2 -4 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 1.9
vertex -2.9 -2.4 2.2
vertex -2.9 -2.4 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 1.9
vertex -2.2 -4 2.2
vertex -2.9 -2.4 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 1.9
vertex -2.2 -0.8 2.2
vertex -2.2 -0.8 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 1.9
vertex -2.9 -2.4 2.2
vertex -2.2 -0.8 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 1.9
vertex -0.6 -0.1 2.2
vertex -0.6 -0.1 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 1.9
vertex -2.2 -0.8 2.2
vertex -0.6 -0.1 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 1.9
vertex 1 -0.8 2.2
vertex 1 -0.8 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 1.9
vertex -0.6 -0.1 2.2
vertex 1 -0.8 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 1.9
vertex 1.7 -2.4 2.2
vertex 1.7 -2.4 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 1.9
vertex 1 -0.8 2.2
vertex 1.7 -2.4 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 10.9
vertex 1 -4 11.2
vertex 1 -4 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 10.9
vertex 1.7 -2.4 11.2
vertex 1 -4 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 10.9
vertex -0.6 -4.7 11.2
vertex -0.6 -4.7 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 10.9
vertex 1 -4 11.2
vertex -0.6 -4.7 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 10.9
vertex -2.2 -4 11.2
vertex -2.2 -4 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 10.9
vertex -0.6 -4.7 11.2
vertex -2.2 -4 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 10.9
vertex -2.9 -2.4 11.2
vertex -2.9 -2.4 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 10.9
vertex -2.2 -4 11.2
vertex -2.9 -2.4 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 10.9
vertex -2.2 -0.8 11.2
vertex -2.2 -0.8 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 10.9
vertex -2.9 -2.4 11.2
vertex -2.2 -0.8 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 10.9
vertex -0.6 -0.1 11.2
vertex -0.6 -0.1 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 10.9
vertex -2.2 -0.8 11.2
vertex -0.6 -0.1 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 10.9
vertex 1 -0.8 11.2
vertex 1 -0.8 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 10.9
vertex -0.6 -0.1 11.2
vertex 1 -0.8 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 10.9
vertex 1.7 -2.4 11.2
vertex 1.7 -2.4 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 10.9
vertex 1 -0.8 11.2
vertex 1.7 -2.4 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 18.9
vertex 1 -4 19.2
vertex 1 -4 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 18.9
vertex 1.7 -2.4 19.2
vertex 1 -4 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 18.9
vertex -0.6 -4.7 19.2
vertex -0.6 -4.7 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 18.9
vertex 1 -4 19.2
vertex -0.6 -4.7 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 18.9
vertex -2.2 -4 19.2
vertex -2.2 -4 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 18.9
vertex -0.6 -4.7 19.2
vertex -2.2 -4 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 18.9
vertex -2.9 -2.4 19.2
vertex -2.9 -2.4 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 18.9
vertex -2.2 -4 19.2
vertex -2.9 -2.4 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 18.9
vertex -2.2 -0.8 19.2
vertex -2.2 -0.8 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 18.9
vertex -2.9 -2.4 19.2
vertex -2.2 -0.8 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 18.9
vertex -0.6 -0.1 19.2
vertex -0.6 -0.1 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 18.9
vertex -2.2 -0.8 19.2
vertex -0.6 -0.1 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 18.9
vertex 1 -0.8 19.2
vertex 1 -0.8 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 18.9
vertex -0.6 -0.1 19.2
vertex 1 -0.8 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 18.9
vertex 1.7 -2.4 19.2
vertex 1.7 -2.4 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 18.9
vertex 1 -0.8 19.2
vertex 1.7 -2.4 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.6 -2.4 21.4
vertex 0.9 -3.9 21.7
vertex 0.9 -3.9 21.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.6 -2.4 21.4
vertex 1.6 -2.4 21.7
vertex 0.9 -3.9 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -3.9 21.4
vertex -0.6 -4.6 21.7
vertex -0.6 -4.6 21.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -3.9 21.4
vertex 0.9 -3.9 21.7
vertex -0.6 -4.6 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.6 21.4
vertex -2.1 -3.9 21.7
vertex -2.1 -3.9 21.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.6 21.4
vertex -0.6 -4.6 21.7
vertex -2.1 -3.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -3.9 21.4
vertex -2.8 -2.4 21.7
vertex -2.8 -2.4 21.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -3.9 21.4
vertex -2.1 -3.9 21.7
vertex -2.8 -2.4 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.8 -2.4 21.4
vertex -2.1 -0.9 21.7
vertex -2.1 -0.9 21.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.8 -2.4 21.4
vertex -2.8 -2.4 21.7
vertex -2.1 -0.9 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -0.9 21.4
vertex -0.6 -0.2 21.7
vertex -0.6 -0.2 21.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -0.9 21.4
vertex -2.1 -0.9 21.7
vertex -0.6 -0.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.2 21.4
vertex 0.9 -0.9 21.7
vertex 0.9 -0.9 21.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.2 21.4
vertex -0.6 -0.2 21.7
vertex 0.9 -0.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -0.9 21.4
vertex 1.6 -2.4 21.7
vertex 1.6 -2.4 21.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -0.9 21.4
vertex 0.9 -0.9 21.7
vertex 1.6 -2.4 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 21.7
vertex 1 -4 22
vertex 1 -4 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -2.4 21.7
vertex 1.7 -2.4 22
vertex 1 -4 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 21.7
vertex -0.6 -4.7 22
vertex -0.6 -4.7 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -4 21.7
vertex 1 -4 22
vertex -0.6 -4.7 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 21.7
vertex -2.2 -4 22
vertex -2.2 -4 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.7 21.7
vertex -0.6 -4.7 22
vertex -2.2 -4 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 21.7
vertex -2.9 -2.4 22
vertex -2.9 -2.4 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -4 21.7
vertex -2.2 -4 22
vertex -2.9 -2.4 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 21.7
vertex -2.2 -0.8 22
vertex -2.2 -0.8 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -2.4 21.7
vertex -2.9 -2.4 22
vertex -2.2 -0.8 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 21.7
vertex -0.6 -0.1 22
vertex -0.6 -0.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -0.8 21.7
vertex -2.2 -0.8 22
vertex -0.6 -0.1 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 21.7
vertex 1 -0.8 22
vertex 1 -0.8 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -0.1 21.7
vertex -0.6 -0.1 22
vertex 1 -0.8 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 21.7
vertex 1.7 -2.4 22
vertex 1.7 -2.4 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -0.8 21.7
vertex 1 -0.8 22
vertex 1.7 -2.4 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -2.4 22
vertex 1.1 -4.1 22.3
vertex 1.1 -4.1 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -2.4 22
vertex 1.8 -2.4 22.3
vertex 1.1 -4.1 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -4.1 22
vertex -0.6 -4.8 22.3
vertex -0.6 -4.8 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -4.1 22
vertex 1.1 -4.1 22.3
vertex -0.6 -4.8 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.8 22
vertex -2.3 -4.1 22.3
vertex -2.3 -4.1 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.8 22
vertex -0.6 -4.8 22.3
vertex -2.3 -4.1 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -4.1 22
vertex -3 -2.4 22.3
vertex -3 -2.4 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -4.1 22
vertex -2.3 -4.1 22.3
vertex -3 -2.4 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -2.4 22
vertex -2.3 -0.7 22.3
vertex -2.3 -0.7 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -2.4 22
vertex -3 -2.4 22.3
vertex -2.3 -0.7 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -0.7 22
vertex -0.6 0 22.3
vertex -0.6 0 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -0.7 22
vertex -2.3 -0.7 22.3
vertex -0.6 0 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 0 22
vertex 1.1 -0.7 22.3
vertex 1.1 -0.7 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 0 22
vertex -0.6 0 22.3
vertex 1.1 -0.7 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -0.7 22
vertex 1.8 -2.4 22.3
vertex 1.8 -2.4 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -0.7 22
vertex 1.1 -0.7 22.3
vertex 1.8 -2.4 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.9 -2.4 22.3
vertex 1.1 -4.1 22.8
vertex 1.1 -4.1 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.9 -2.4 22.3
vertex 1.9 -2.4 22.8
vertex 1.1 -4.1 22.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -4.1 22.3
vertex -0.6 -4.8 22.8
vertex -0.6 -4.8 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -4.1 22.3
vertex 1.1 -4.1 22.8
vertex -0.6 -4.8 22.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.8 22.3
vertex -2.3 -4.1 22.8
vertex -2.3 -4.1 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -4.8 22.3
vertex -0.6 -4.8 22.8
vertex -2.3 -4.1 22.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -4.1 22.3
vertex -3.1 -2.4 22.8
vertex -3.1 -2.4 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -4.1 22.3
vertex -2.3 -4.1 22.8
vertex -3.1 -2.4 22.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3.1 -2.4 22.3
vertex -2.3 -0.7 22.8
vertex -2.3 -0.7 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3.1 -2.4 22.3
vertex -3.1 -2.4 22.8
vertex -2.3 -0.7 22.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -0.7 22.3
vertex -0.6 0.1 22.8
vertex -0.6 0.1 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -0.7 22.3
vertex -2.3 -0.7 22.8
vertex -0.6 0.1 22.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 0.1 22.3
vertex 1.1 -0.7 22.8
vertex 1.1 -0.7 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 0.1 22.3
vertex -0.6 0.1 22.8
vertex 1.1 -0.7 22.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -0.7 22.3
vertex 1.9 -2.4 22.8
vertex 1.9 -2.4 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -0.7 22.3
vertex 1.1 -0.7 22.8
vertex 1.9 -2.4 22.8
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 1.8 -2.4 22.8
vertex -0.6 -2.4 30.3
vertex 1.1 -4.1 22.8
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 1.1 -4.1 22.8
vertex -0.6 -2.4 30.3
vertex -0.6 -4.8 22.8
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex -0.6 -4.8 22.8
vertex -0.6 -2.4 30.3
vertex -2.3 -4.1 22.8
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex -2.3 -4.1 22.8
vertex -0.6 -2.4 30.3
vertex -3 -2.4 22.8
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex -3 -2.4 22.8
vertex -0.6 -2.4 30.3
vertex -2.3 -0.7 22.8
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex -2.3 -0.7 22.8
vertex -0.6 -2.4 30.3
vertex -0.6 0 22.8
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex -0.6 0 22.8
vertex -0.6 -2.4 30.3
vertex 1.1 -0.7 22.8
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 1.1 -0.7 22.8
vertex -0.6 -2.4 30.3
vertex 1.8 -2.4 22.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex -0.5 -2.4 30.6
vertex -0.6 -2.4 32
vertex -0.5 -2.5 30.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex -0.5 -2.5 30.6
vertex -0.6 -2.4 32
vertex -0.6 -2.5 30.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -2.5 30.6
vertex -0.6 -2.4 32
vertex -0.7 -2.5 30.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -2.5 30.6
vertex -0.6 -2.4 32
vertex -0.7 -2.4 30.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -0.7 -2.4 30.6
vertex -0.6 -2.4 32
vertex -0.7 -2.3 30.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 -2.3 30.6
vertex -0.6 -2.4 32
vertex -0.6 -2.3 30.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -2.3 30.6
vertex -0.6 -2.4 32
vertex -0.5 -2.3 30.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex -0.5 -2.3 30.6
vertex -0.6 -2.4 32
vertex -0.5 -2.4 30.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -2.4 -0.3
vertex 98.3 -4.1 2
vertex 98.3 -4.1 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -2.4 -0.3
vertex 99 -2.4 2
vertex 98.3 -4.1 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -4.1 -0.3
vertex 96.6 -4.8 2
vertex 96.6 -4.8 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -4.1 -0.3
vertex 98.3 -4.1 2
vertex 96.6 -4.8 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.8 -0.3
vertex 94.9 -4.1 2
vertex 94.9 -4.1 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.8 -0.3
vertex 96.6 -4.8 2
vertex 94.9 -4.1 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -4.1 -0.3
vertex 94.2 -2.4 2
vertex 94.2 -2.4 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -4.1 -0.3
vertex 94.9 -4.1 2
vertex 94.2 -2.4 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -2.4 -0.3
vertex 94.9 -0.7 2
vertex 94.9 -0.7 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -2.4 -0.3
vertex 94.2 -2.4 2
vertex 94.9 -0.7 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -0.7 -0.3
vertex 96.6 0 2
vertex 96.6 0 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -0.7 -0.3
vertex 94.9 -0.7 2
vertex 96.6 0 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 0 -0.3
vertex 98.3 -0.7 2
vertex 98.3 -0.7 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 0 -0.3
vertex 96.6 0 2
vertex 98.3 -0.7 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -0.7 -0.3
vertex 99 -2.4 2
vertex 99 -2.4 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -0.7 -0.3
vertex 98.3 -0.7 2
vertex 99 -2.4 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.7 -2.4 -0.3
vertex 98.1 -3.9 22.3
vertex 98.1 -3.9 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.7 -2.4 -0.3
vertex 98.7 -2.4 22.3
vertex 98.1 -3.9 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -3.9 -0.3
vertex 96.6 -4.5 22.3
vertex 96.6 -4.5 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -3.9 -0.3
vertex 98.1 -3.9 22.3
vertex 96.6 -4.5 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.5 -0.3
vertex 95.1 -3.9 22.3
vertex 95.1 -3.9 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.5 -0.3
vertex 96.6 -4.5 22.3
vertex 95.1 -3.9 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -3.9 -0.3
vertex 94.5 -2.4 22.3
vertex 94.5 -2.4 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -3.9 -0.3
vertex 95.1 -3.9 22.3
vertex 94.5 -2.4 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.5 -2.4 -0.3
vertex 95.1 -0.9 22.3
vertex 95.1 -0.9 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.5 -2.4 -0.3
vertex 94.5 -2.4 22.3
vertex 95.1 -0.9 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -0.9 -0.3
vertex 96.6 -0.3 22.3
vertex 96.6 -0.3 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -0.9 -0.3
vertex 95.1 -0.9 22.3
vertex 96.6 -0.3 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.3 -0.3
vertex 98.1 -0.9 22.3
vertex 98.1 -0.9 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.3 -0.3
vertex 96.6 -0.3 22.3
vertex 98.1 -0.9 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -0.9 -0.3
vertex 98.7 -2.4 22.3
vertex 98.7 -2.4 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -0.9 -0.3
vertex 98.1 -0.9 22.3
vertex 98.7 -2.4 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 1.9
vertex 98.2 -4 2.2
vertex 98.2 -4 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 1.9
vertex 98.9 -2.4 2.2
vertex 98.2 -4 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 1.9
vertex 96.6 -4.7 2.2
vertex 96.6 -4.7 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 1.9
vertex 98.2 -4 2.2
vertex 96.6 -4.7 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 1.9
vertex 95 -4 2.2
vertex 95 -4 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 1.9
vertex 96.6 -4.7 2.2
vertex 95 -4 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 1.9
vertex 94.3 -2.4 2.2
vertex 94.3 -2.4 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 1.9
vertex 95 -4 2.2
vertex 94.3 -2.4 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 1.9
vertex 95 -0.8 2.2
vertex 95 -0.8 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 1.9
vertex 94.3 -2.4 2.2
vertex 95 -0.8 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 1.9
vertex 96.6 -0.1 2.2
vertex 96.6 -0.1 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 1.9
vertex 95 -0.8 2.2
vertex 96.6 -0.1 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 1.9
vertex 98.2 -0.8 2.2
vertex 98.2 -0.8 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 1.9
vertex 96.6 -0.1 2.2
vertex 98.2 -0.8 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 1.9
vertex 98.9 -2.4 2.2
vertex 98.9 -2.4 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 1.9
vertex 98.2 -0.8 2.2
vertex 98.9 -2.4 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 10.9
vertex 98.2 -4 11.2
vertex 98.2 -4 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 10.9
vertex 98.9 -2.4 11.2
vertex 98.2 -4 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 10.9
vertex 96.6 -4.7 11.2
vertex 96.6 -4.7 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 10.9
vertex 98.2 -4 11.2
vertex 96.6 -4.7 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 10.9
vertex 95 -4 11.2
vertex 95 -4 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 10.9
vertex 96.6 -4.7 11.2
vertex 95 -4 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 10.9
vertex 94.3 -2.4 11.2
vertex 94.3 -2.4 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 10.9
vertex 95 -4 11.2
vertex 94.3 -2.4 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 10.9
vertex 95 -0.8 11.2
vertex 95 -0.8 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 10.9
vertex 94.3 -2.4 11.2
vertex 95 -0.8 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 10.9
vertex 96.6 -0.1 11.2
vertex 96.6 -0.1 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 10.9
vertex 95 -0.8 11.2
vertex 96.6 -0.1 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 10.9
vertex 98.2 -0.8 11.2
vertex 98.2 -0.8 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 10.9
vertex 96.6 -0.1 11.2
vertex 98.2 -0.8 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 10.9
vertex 98.9 -2.4 11.2
vertex 98.9 -2.4 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 10.9
vertex 98.2 -0.8 11.2
vertex 98.9 -2.4 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 18.9
vertex 98.2 -4 19.2
vertex 98.2 -4 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 18.9
vertex 98.9 -2.4 19.2
vertex 98.2 -4 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 18.9
vertex 96.6 -4.7 19.2
vertex 96.6 -4.7 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 18.9
vertex 98.2 -4 19.2
vertex 96.6 -4.7 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 18.9
vertex 95 -4 19.2
vertex 95 -4 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 18.9
vertex 96.6 -4.7 19.2
vertex 95 -4 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 18.9
vertex 94.3 -2.4 19.2
vertex 94.3 -2.4 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 18.9
vertex 95 -4 19.2
vertex 94.3 -2.4 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 18.9
vertex 95 -0.8 19.2
vertex 95 -0.8 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 18.9
vertex 94.3 -2.4 19.2
vertex 95 -0.8 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 18.9
vertex 96.6 -0.1 19.2
vertex 96.6 -0.1 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 18.9
vertex 95 -0.8 19.2
vertex 96.6 -0.1 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 18.9
vertex 98.2 -0.8 19.2
vertex 98.2 -0.8 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 18.9
vertex 96.6 -0.1 19.2
vertex 98.2 -0.8 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 18.9
vertex 98.9 -2.4 19.2
vertex 98.9 -2.4 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 18.9
vertex 98.2 -0.8 19.2
vertex 98.9 -2.4 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.8 -2.4 21.4
vertex 98.1 -3.9 21.7
vertex 98.1 -3.9 21.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.8 -2.4 21.4
vertex 98.8 -2.4 21.7
vertex 98.1 -3.9 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -3.9 21.4
vertex 96.6 -4.6 21.7
vertex 96.6 -4.6 21.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -3.9 21.4
vertex 98.1 -3.9 21.7
vertex 96.6 -4.6 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.6 21.4
vertex 95.1 -3.9 21.7
vertex 95.1 -3.9 21.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.6 21.4
vertex 96.6 -4.6 21.7
vertex 95.1 -3.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -3.9 21.4
vertex 94.4 -2.4 21.7
vertex 94.4 -2.4 21.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -3.9 21.4
vertex 95.1 -3.9 21.7
vertex 94.4 -2.4 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.4 -2.4 21.4
vertex 95.1 -0.9 21.7
vertex 95.1 -0.9 21.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.4 -2.4 21.4
vertex 94.4 -2.4 21.7
vertex 95.1 -0.9 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -0.9 21.4
vertex 96.6 -0.2 21.7
vertex 96.6 -0.2 21.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -0.9 21.4
vertex 95.1 -0.9 21.7
vertex 96.6 -0.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.2 21.4
vertex 98.1 -0.9 21.7
vertex 98.1 -0.9 21.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.2 21.4
vertex 96.6 -0.2 21.7
vertex 98.1 -0.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -0.9 21.4
vertex 98.8 -2.4 21.7
vertex 98.8 -2.4 21.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -0.9 21.4
vertex 98.1 -0.9 21.7
vertex 98.8 -2.4 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 21.7
vertex 98.2 -4 22
vertex 98.2 -4 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -2.4 21.7
vertex 98.9 -2.4 22
vertex 98.2 -4 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 21.7
vertex 96.6 -4.7 22
vertex 96.6 -4.7 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -4 21.7
vertex 98.2 -4 22
vertex 96.6 -4.7 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 21.7
vertex 95 -4 22
vertex 95 -4 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.7 21.7
vertex 96.6 -4.7 22
vertex 95 -4 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 21.7
vertex 94.3 -2.4 22
vertex 94.3 -2.4 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -4 21.7
vertex 95 -4 22
vertex 94.3 -2.4 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 21.7
vertex 95 -0.8 22
vertex 95 -0.8 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -2.4 21.7
vertex 94.3 -2.4 22
vertex 95 -0.8 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 21.7
vertex 96.6 -0.1 22
vertex 96.6 -0.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -0.8 21.7
vertex 95 -0.8 22
vertex 96.6 -0.1 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 21.7
vertex 98.2 -0.8 22
vertex 98.2 -0.8 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -0.1 21.7
vertex 96.6 -0.1 22
vertex 98.2 -0.8 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 21.7
vertex 98.9 -2.4 22
vertex 98.9 -2.4 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -0.8 21.7
vertex 98.2 -0.8 22
vertex 98.9 -2.4 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -2.4 22
vertex 98.3 -4.1 22.3
vertex 98.3 -4.1 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -2.4 22
vertex 99 -2.4 22.3
vertex 98.3 -4.1 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -4.1 22
vertex 96.6 -4.8 22.3
vertex 96.6 -4.8 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -4.1 22
vertex 98.3 -4.1 22.3
vertex 96.6 -4.8 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.8 22
vertex 94.9 -4.1 22.3
vertex 94.9 -4.1 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.8 22
vertex 96.6 -4.8 22.3
vertex 94.9 -4.1 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -4.1 22
vertex 94.2 -2.4 22.3
vertex 94.2 -2.4 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -4.1 22
vertex 94.9 -4.1 22.3
vertex 94.2 -2.4 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -2.4 22
vertex 94.9 -0.7 22.3
vertex 94.9 -0.7 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -2.4 22
vertex 94.2 -2.4 22.3
vertex 94.9 -0.7 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -0.7 22
vertex 96.6 0 22.3
vertex 96.6 0 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -0.7 22
vertex 94.9 -0.7 22.3
vertex 96.6 0 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 0 22
vertex 98.3 -0.7 22.3
vertex 98.3 -0.7 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 0 22
vertex 96.6 0 22.3
vertex 98.3 -0.7 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -0.7 22
vertex 99 -2.4 22.3
vertex 99 -2.4 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -0.7 22
vertex 98.3 -0.7 22.3
vertex 99 -2.4 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99.1 -2.4 22.3
vertex 98.3 -4.1 22.8
vertex 98.3 -4.1 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99.1 -2.4 22.3
vertex 99.1 -2.4 22.8
vertex 98.3 -4.1 22.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -4.1 22.3
vertex 96.6 -4.8 22.8
vertex 96.6 -4.8 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -4.1 22.3
vertex 98.3 -4.1 22.8
vertex 96.6 -4.8 22.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.8 22.3
vertex 94.9 -4.1 22.8
vertex 94.9 -4.1 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -4.8 22.3
vertex 96.6 -4.8 22.8
vertex 94.9 -4.1 22.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -4.1 22.3
vertex 94.1 -2.4 22.8
vertex 94.1 -2.4 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -4.1 22.3
vertex 94.9 -4.1 22.8
vertex 94.1 -2.4 22.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.1 -2.4 22.3
vertex 94.9 -0.7 22.8
vertex 94.9 -0.7 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.1 -2.4 22.3
vertex 94.1 -2.4 22.8
vertex 94.9 -0.7 22.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -0.7 22.3
vertex 96.6 0.1 22.8
vertex 96.6 0.1 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -0.7 22.3
vertex 94.9 -0.7 22.8
vertex 96.6 0.1 22.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 0.1 22.3
vertex 98.3 -0.7 22.8
vertex 98.3 -0.7 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 0.1 22.3
vertex 96.6 0.1 22.8
vertex 98.3 -0.7 22.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -0.7 22.3
vertex 99.1 -2.4 22.8
vertex 99.1 -2.4 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -0.7 22.3
vertex 98.3 -0.7 22.8
vertex 99.1 -2.4 22.8
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 99 -2.4 22.8
vertex 96.6 -2.4 30.3
vertex 98.3 -4.1 22.8
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 98.3 -4.1 22.8
vertex 96.6 -2.4 30.3
vertex 96.6 -4.8 22.8
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 96.6 -4.8 22.8
vertex 96.6 -2.4 30.3
vertex 94.9 -4.1 22.8
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex 94.9 -4.1 22.8
vertex 96.6 -2.4 30.3
vertex 94.2 -2.4 22.8
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex 94.2 -2.4 22.8
vertex 96.6 -2.4 30.3
vertex 94.9 -0.7 22.8
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex 94.9 -0.7 22.8
vertex 96.6 -2.4 30.3
vertex 96.6 0 22.8
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 96.6 0 22.8
vertex 96.6 -2.4 30.3
vertex 98.3 -0.7 22.8
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 98.3 -0.7 22.8
vertex 96.6 -2.4 30.3
vertex 99 -2.4 22.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 96.7 -2.4 30.6
vertex 96.6 -2.4 32
vertex 96.7 -2.5 30.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 96.7 -2.5 30.6
vertex 96.6 -2.4 32
vertex 96.6 -2.5 30.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -2.5 30.6
vertex 96.6 -2.4 32
vertex 96.5 -2.5 30.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 96.5 -2.5 30.6
vertex 96.6 -2.4 32
vertex 96.5 -2.4 30.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 96.5 -2.4 30.6
vertex 96.6 -2.4 32
vertex 96.5 -2.3 30.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 96.5 -2.3 30.6
vertex 96.6 -2.4 32
vertex 96.6 -2.3 30.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -2.3 30.6
vertex 96.6 -2.4 32
vertex 96.7 -2.3 30.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 96.7 -2.3 30.6
vertex 96.6 -2.4 32
vertex 96.7 -2.4 30.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -53.6 -0.3
vertex 1.1 -55.3 2
vertex 1.1 -55.3 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -53.6 -0.3
vertex 1.8 -53.6 2
vertex 1.1 -55.3 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -55.3 -0.3
vertex -0.6 -56 2
vertex -0.6 -56 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -55.3 -0.3
vertex 1.1 -55.3 2
vertex -0.6 -56 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -56 -0.3
vertex -2.3 -55.3 2
vertex -2.3 -55.3 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -56 -0.3
vertex -0.6 -56 2
vertex -2.3 -55.3 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -55.3 -0.3
vertex -3 -53.6 2
vertex -3 -53.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -55.3 -0.3
vertex -2.3 -55.3 2
vertex -3 -53.6 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -53.6 -0.3
vertex -2.3 -51.9 2
vertex -2.3 -51.9 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -53.6 -0.3
vertex -3 -53.6 2
vertex -2.3 -51.9 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -51.9 -0.3
vertex -0.6 -51.2 2
vertex -0.6 -51.2 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -51.9 -0.3
vertex -2.3 -51.9 2
vertex -0.6 -51.2 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.2 -0.3
vertex 1.1 -51.9 2
vertex 1.1 -51.9 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.2 -0.3
vertex -0.6 -51.2 2
vertex 1.1 -51.9 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -51.9 -0.3
vertex 1.8 -53.6 2
vertex 1.8 -53.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -51.9 -0.3
vertex 1.1 -51.9 2
vertex 1.8 -53.6 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.5 -53.6 -0.3
vertex 0.9 -55.1 22.3
vertex 0.9 -55.1 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.5 -53.6 -0.3
vertex 1.5 -53.6 22.3
vertex 0.9 -55.1 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -55.1 -0.3
vertex -0.6 -55.7 22.3
vertex -0.6 -55.7 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -55.1 -0.3
vertex 0.9 -55.1 22.3
vertex -0.6 -55.7 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.7 -0.3
vertex -2.1 -55.1 22.3
vertex -2.1 -55.1 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.7 -0.3
vertex -0.6 -55.7 22.3
vertex -2.1 -55.1 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -55.1 -0.3
vertex -2.7 -53.6 22.3
vertex -2.7 -53.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -55.1 -0.3
vertex -2.1 -55.1 22.3
vertex -2.7 -53.6 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.7 -53.6 -0.3
vertex -2.1 -52.1 22.3
vertex -2.1 -52.1 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.7 -53.6 -0.3
vertex -2.7 -53.6 22.3
vertex -2.1 -52.1 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -52.1 -0.3
vertex -0.6 -51.5 22.3
vertex -0.6 -51.5 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -52.1 -0.3
vertex -2.1 -52.1 22.3
vertex -0.6 -51.5 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.5 -0.3
vertex 0.9 -52.1 22.3
vertex 0.9 -52.1 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.5 -0.3
vertex -0.6 -51.5 22.3
vertex 0.9 -52.1 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -52.1 -0.3
vertex 1.5 -53.6 22.3
vertex 1.5 -53.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -52.1 -0.3
vertex 0.9 -52.1 22.3
vertex 1.5 -53.6 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 1.9
vertex 1 -55.2 2.2
vertex 1 -55.2 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 1.9
vertex 1.7 -53.6 2.2
vertex 1 -55.2 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 1.9
vertex -0.6 -55.9 2.2
vertex -0.6 -55.9 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 1.9
vertex 1 -55.2 2.2
vertex -0.6 -55.9 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 1.9
vertex -2.2 -55.2 2.2
vertex -2.2 -55.2 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 1.9
vertex -0.6 -55.9 2.2
vertex -2.2 -55.2 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 1.9
vertex -2.9 -53.6 2.2
vertex -2.9 -53.6 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 1.9
vertex -2.2 -55.2 2.2
vertex -2.9 -53.6 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 1.9
vertex -2.2 -52 2.2
vertex -2.2 -52 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 1.9
vertex -2.9 -53.6 2.2
vertex -2.2 -52 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 1.9
vertex -0.6 -51.3 2.2
vertex -0.6 -51.3 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 1.9
vertex -2.2 -52 2.2
vertex -0.6 -51.3 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 1.9
vertex 1 -52 2.2
vertex 1 -52 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 1.9
vertex -0.6 -51.3 2.2
vertex 1 -52 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 1.9
vertex 1.7 -53.6 2.2
vertex 1.7 -53.6 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 1.9
vertex 1 -52 2.2
vertex 1.7 -53.6 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 10.9
vertex 1 -55.2 11.2
vertex 1 -55.2 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 10.9
vertex 1.7 -53.6 11.2
vertex 1 -55.2 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 10.9
vertex -0.6 -55.9 11.2
vertex -0.6 -55.9 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 10.9
vertex 1 -55.2 11.2
vertex -0.6 -55.9 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 10.9
vertex -2.2 -55.2 11.2
vertex -2.2 -55.2 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 10.9
vertex -0.6 -55.9 11.2
vertex -2.2 -55.2 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 10.9
vertex -2.9 -53.6 11.2
vertex -2.9 -53.6 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 10.9
vertex -2.2 -55.2 11.2
vertex -2.9 -53.6 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 10.9
vertex -2.2 -52 11.2
vertex -2.2 -52 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 10.9
vertex -2.9 -53.6 11.2
vertex -2.2 -52 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 10.9
vertex -0.6 -51.3 11.2
vertex -0.6 -51.3 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 10.9
vertex -2.2 -52 11.2
vertex -0.6 -51.3 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 10.9
vertex 1 -52 11.2
vertex 1 -52 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 10.9
vertex -0.6 -51.3 11.2
vertex 1 -52 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 10.9
vertex 1.7 -53.6 11.2
vertex 1.7 -53.6 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 10.9
vertex 1 -52 11.2
vertex 1.7 -53.6 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 18.9
vertex 1 -55.2 19.2
vertex 1 -55.2 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 18.9
vertex 1.7 -53.6 19.2
vertex 1 -55.2 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 18.9
vertex -0.6 -55.9 19.2
vertex -0.6 -55.9 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 18.9
vertex 1 -55.2 19.2
vertex -0.6 -55.9 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 18.9
vertex -2.2 -55.2 19.2
vertex -2.2 -55.2 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 18.9
vertex -0.6 -55.9 19.2
vertex -2.2 -55.2 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 18.9
vertex -2.9 -53.6 19.2
vertex -2.9 -53.6 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 18.9
vertex -2.2 -55.2 19.2
vertex -2.9 -53.6 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 18.9
vertex -2.2 -52 19.2
vertex -2.2 -52 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 18.9
vertex -2.9 -53.6 19.2
vertex -2.2 -52 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 18.9
vertex -0.6 -51.3 19.2
vertex -0.6 -51.3 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 18.9
vertex -2.2 -52 19.2
vertex -0.6 -51.3 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 18.9
vertex 1 -52 19.2
vertex 1 -52 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 18.9
vertex -0.6 -51.3 19.2
vertex 1 -52 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 18.9
vertex 1.7 -53.6 19.2
vertex 1.7 -53.6 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 18.9
vertex 1 -52 19.2
vertex 1.7 -53.6 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.6 -53.6 21.4
vertex 0.9 -55.1 21.7
vertex 0.9 -55.1 21.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.6 -53.6 21.4
vertex 1.6 -53.6 21.7
vertex 0.9 -55.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -55.1 21.4
vertex -0.6 -55.8 21.7
vertex -0.6 -55.8 21.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 0.9 -55.1 21.4
vertex 0.9 -55.1 21.7
vertex -0.6 -55.8 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.8 21.4
vertex -2.1 -55.1 21.7
vertex -2.1 -55.1 21.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.8 21.4
vertex -0.6 -55.8 21.7
vertex -2.1 -55.1 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -55.1 21.4
vertex -2.8 -53.6 21.7
vertex -2.8 -53.6 21.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.1 -55.1 21.4
vertex -2.1 -55.1 21.7
vertex -2.8 -53.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.8 -53.6 21.4
vertex -2.1 -52.1 21.7
vertex -2.1 -52.1 21.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.8 -53.6 21.4
vertex -2.8 -53.6 21.7
vertex -2.1 -52.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -52.1 21.4
vertex -0.6 -51.4 21.7
vertex -0.6 -51.4 21.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.1 -52.1 21.4
vertex -2.1 -52.1 21.7
vertex -0.6 -51.4 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.4 21.4
vertex 0.9 -52.1 21.7
vertex 0.9 -52.1 21.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.4 21.4
vertex -0.6 -51.4 21.7
vertex 0.9 -52.1 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -52.1 21.4
vertex 1.6 -53.6 21.7
vertex 1.6 -53.6 21.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 0.9 -52.1 21.4
vertex 0.9 -52.1 21.7
vertex 1.6 -53.6 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 21.7
vertex 1 -55.2 22
vertex 1 -55.2 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.7 -53.6 21.7
vertex 1.7 -53.6 22
vertex 1 -55.2 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 21.7
vertex -0.6 -55.9 22
vertex -0.6 -55.9 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1 -55.2 21.7
vertex 1 -55.2 22
vertex -0.6 -55.9 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 21.7
vertex -2.2 -55.2 22
vertex -2.2 -55.2 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -55.9 21.7
vertex -0.6 -55.9 22
vertex -2.2 -55.2 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 21.7
vertex -2.9 -53.6 22
vertex -2.9 -53.6 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.2 -55.2 21.7
vertex -2.2 -55.2 22
vertex -2.9 -53.6 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 21.7
vertex -2.2 -52 22
vertex -2.2 -52 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -2.9 -53.6 21.7
vertex -2.9 -53.6 22
vertex -2.2 -52 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 21.7
vertex -0.6 -51.3 22
vertex -0.6 -51.3 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.2 -52 21.7
vertex -2.2 -52 22
vertex -0.6 -51.3 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 21.7
vertex 1 -52 22
vertex 1 -52 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.3 21.7
vertex -0.6 -51.3 22
vertex 1 -52 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 21.7
vertex 1.7 -53.6 22
vertex 1.7 -53.6 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1 -52 21.7
vertex 1 -52 22
vertex 1.7 -53.6 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -53.6 22
vertex 1.1 -55.3 22.3
vertex 1.1 -55.3 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.8 -53.6 22
vertex 1.8 -53.6 22.3
vertex 1.1 -55.3 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -55.3 22
vertex -0.6 -56 22.3
vertex -0.6 -56 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -55.3 22
vertex 1.1 -55.3 22.3
vertex -0.6 -56 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -56 22
vertex -2.3 -55.3 22.3
vertex -2.3 -55.3 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -56 22
vertex -0.6 -56 22.3
vertex -2.3 -55.3 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -55.3 22
vertex -3 -53.6 22.3
vertex -3 -53.6 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -55.3 22
vertex -2.3 -55.3 22.3
vertex -3 -53.6 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -53.6 22
vertex -2.3 -51.9 22.3
vertex -2.3 -51.9 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3 -53.6 22
vertex -3 -53.6 22.3
vertex -2.3 -51.9 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -51.9 22
vertex -0.6 -51.2 22.3
vertex -0.6 -51.2 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -51.9 22
vertex -2.3 -51.9 22.3
vertex -0.6 -51.2 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.2 22
vertex 1.1 -51.9 22.3
vertex 1.1 -51.9 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.2 22
vertex -0.6 -51.2 22.3
vertex 1.1 -51.9 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -51.9 22
vertex 1.8 -53.6 22.3
vertex 1.8 -53.6 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -51.9 22
vertex 1.1 -51.9 22.3
vertex 1.8 -53.6 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.9 -53.6 22.3
vertex 1.1 -55.3 22.8
vertex 1.1 -55.3 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 1.9 -53.6 22.3
vertex 1.9 -53.6 22.8
vertex 1.1 -55.3 22.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -55.3 22.3
vertex -0.6 -56 22.8
vertex -0.6 -56 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 1.1 -55.3 22.3
vertex 1.1 -55.3 22.8
vertex -0.6 -56 22.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -56 22.3
vertex -2.3 -55.3 22.8
vertex -2.3 -55.3 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -56 22.3
vertex -0.6 -56 22.8
vertex -2.3 -55.3 22.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -55.3 22.3
vertex -3.1 -53.6 22.8
vertex -3.1 -53.6 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -2.3 -55.3 22.3
vertex -2.3 -55.3 22.8
vertex -3.1 -53.6 22.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3.1 -53.6 22.3
vertex -2.3 -51.9 22.8
vertex -2.3 -51.9 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -3.1 -53.6 22.3
vertex -3.1 -53.6 22.8
vertex -2.3 -51.9 22.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -51.9 22.3
vertex -0.6 -51.1 22.8
vertex -0.6 -51.1 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -2.3 -51.9 22.3
vertex -2.3 -51.9 22.8
vertex -0.6 -51.1 22.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.1 22.3
vertex 1.1 -51.9 22.8
vertex 1.1 -51.9 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -51.1 22.3
vertex -0.6 -51.1 22.8
vertex 1.1 -51.9 22.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -51.9 22.3
vertex 1.9 -53.6 22.8
vertex 1.9 -53.6 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 1.1 -51.9 22.3
vertex 1.1 -51.9 22.8
vertex 1.9 -53.6 22.8
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 1.8 -53.6 22.8
vertex -0.6 -53.6 30.3
vertex 1.1 -55.3 22.8
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 1.1 -55.3 22.8
vertex -0.6 -53.6 30.3
vertex -0.6 -56 22.8
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex -0.6 -56 22.8
vertex -0.6 -53.6 30.3
vertex -2.3 -55.3 22.8
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex -2.3 -55.3 22.8
vertex -0.6 -53.6 30.3
vertex -3 -53.6 22.8
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex -3 -53.6 22.8
vertex -0.6 -53.6 30.3
vertex -2.3 -51.9 22.8
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex -2.3 -51.9 22.8
vertex -0.6 -53.6 30.3
vertex -0.6 -51.2 22.8
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex -0.6 -51.2 22.8
vertex -0.6 -53.6 30.3
vertex 1.1 -51.9 22.8
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 1.1 -51.9 22.8
vertex -0.6 -53.6 30.3
vertex 1.8 -53.6 22.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex -0.5 -53.6 30.6
vertex -0.6 -53.6 32
vertex -0.5 -53.7 30.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex -0.5 -53.7 30.6
vertex -0.6 -53.6 32
vertex -0.6 -53.7 30.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex -0.6 -53.7 30.6
vertex -0.6 -53.6 32
vertex -0.7 -53.7 30.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex -0.7 -53.7 30.6
vertex -0.6 -53.6 32
vertex -0.7 -53.6 30.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex -0.7 -53.6 30.6
vertex -0.6 -53.6 32
vertex -0.7 -53.5 30.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex -0.7 -53.5 30.6
vertex -0.6 -53.6 32
vertex -0.6 -53.5 30.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex -0.6 -53.5 30.6
vertex -0.6 -53.6 32
vertex -0.5 -53.5 30.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex -0.5 -53.5 30.6
vertex -0.6 -53.6 32
vertex -0.5 -53.6 30.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -53.6 -0.3
vertex 98.3 -55.3 2
vertex 98.3 -55.3 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -53.6 -0.3
vertex 99 -53.6 2
vertex 98.3 -55.3 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -55.3 -0.3
vertex 96.6 -56 2
vertex 96.6 -56 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -55.3 -0.3
vertex 98.3 -55.3 2
vertex 96.6 -56 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -56 -0.3
vertex 94.9 -55.3 2
vertex 94.9 -55.3 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -56 -0.3
vertex 96.6 -56 2
vertex 94.9 -55.3 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -55.3 -0.3
vertex 94.2 -53.6 2
vertex 94.2 -53.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -55.3 -0.3
vertex 94.9 -55.3 2
vertex 94.2 -53.6 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -53.6 -0.3
vertex 94.9 -51.9 2
vertex 94.9 -51.9 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -53.6 -0.3
vertex 94.2 -53.6 2
vertex 94.9 -51.9 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -51.9 -0.3
vertex 96.6 -51.2 2
vertex 96.6 -51.2 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -51.9 -0.3
vertex 94.9 -51.9 2
vertex 96.6 -51.2 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.2 -0.3
vertex 98.3 -51.9 2
vertex 98.3 -51.9 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.2 -0.3
vertex 96.6 -51.2 2
vertex 98.3 -51.9 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -51.9 -0.3
vertex 99 -53.6 2
vertex 99 -53.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -51.9 -0.3
vertex 98.3 -51.9 2
vertex 99 -53.6 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.7 -53.6 -0.3
vertex 98.1 -55.1 22.3
vertex 98.1 -55.1 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.7 -53.6 -0.3
vertex 98.7 -53.6 22.3
vertex 98.1 -55.1 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -55.1 -0.3
vertex 96.6 -55.7 22.3
vertex 96.6 -55.7 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -55.1 -0.3
vertex 98.1 -55.1 22.3
vertex 96.6 -55.7 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.7 -0.3
vertex 95.1 -55.1 22.3
vertex 95.1 -55.1 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.7 -0.3
vertex 96.6 -55.7 22.3
vertex 95.1 -55.1 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -55.1 -0.3
vertex 94.5 -53.6 22.3
vertex 94.5 -53.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -55.1 -0.3
vertex 95.1 -55.1 22.3
vertex 94.5 -53.6 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.5 -53.6 -0.3
vertex 95.1 -52.1 22.3
vertex 95.1 -52.1 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.5 -53.6 -0.3
vertex 94.5 -53.6 22.3
vertex 95.1 -52.1 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -52.1 -0.3
vertex 96.6 -51.5 22.3
vertex 96.6 -51.5 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -52.1 -0.3
vertex 95.1 -52.1 22.3
vertex 96.6 -51.5 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.5 -0.3
vertex 98.1 -52.1 22.3
vertex 98.1 -52.1 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.5 -0.3
vertex 96.6 -51.5 22.3
vertex 98.1 -52.1 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -52.1 -0.3
vertex 98.7 -53.6 22.3
vertex 98.7 -53.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -52.1 -0.3
vertex 98.1 -52.1 22.3
vertex 98.7 -53.6 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 1.9
vertex 98.2 -55.2 2.2
vertex 98.2 -55.2 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 1.9
vertex 98.9 -53.6 2.2
vertex 98.2 -55.2 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 1.9
vertex 96.6 -55.9 2.2
vertex 96.6 -55.9 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 1.9
vertex 98.2 -55.2 2.2
vertex 96.6 -55.9 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 1.9
vertex 95 -55.2 2.2
vertex 95 -55.2 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 1.9
vertex 96.6 -55.9 2.2
vertex 95 -55.2 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 1.9
vertex 94.3 -53.6 2.2
vertex 94.3 -53.6 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 1.9
vertex 95 -55.2 2.2
vertex 94.3 -53.6 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 1.9
vertex 95 -52 2.2
vertex 95 -52 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 1.9
vertex 94.3 -53.6 2.2
vertex 95 -52 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 1.9
vertex 96.6 -51.3 2.2
vertex 96.6 -51.3 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 1.9
vertex 95 -52 2.2
vertex 96.6 -51.3 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 1.9
vertex 98.2 -52 2.2
vertex 98.2 -52 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 1.9
vertex 96.6 -51.3 2.2
vertex 98.2 -52 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 1.9
vertex 98.9 -53.6 2.2
vertex 98.9 -53.6 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 1.9
vertex 98.2 -52 2.2
vertex 98.9 -53.6 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 10.9
vertex 98.2 -55.2 11.2
vertex 98.2 -55.2 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 10.9
vertex 98.9 -53.6 11.2
vertex 98.2 -55.2 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 10.9
vertex 96.6 -55.9 11.2
vertex 96.6 -55.9 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 10.9
vertex 98.2 -55.2 11.2
vertex 96.6 -55.9 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 10.9
vertex 95 -55.2 11.2
vertex 95 -55.2 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 10.9
vertex 96.6 -55.9 11.2
vertex 95 -55.2 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 10.9
vertex 94.3 -53.6 11.2
vertex 94.3 -53.6 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 10.9
vertex 95 -55.2 11.2
vertex 94.3 -53.6 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 10.9
vertex 95 -52 11.2
vertex 95 -52 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 10.9
vertex 94.3 -53.6 11.2
vertex 95 -52 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 10.9
vertex 96.6 -51.3 11.2
vertex 96.6 -51.3 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 10.9
vertex 95 -52 11.2
vertex 96.6 -51.3 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 10.9
vertex 98.2 -52 11.2
vertex 98.2 -52 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 10.9
vertex 96.6 -51.3 11.2
vertex 98.2 -52 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 10.9
vertex 98.9 -53.6 11.2
vertex 98.9 -53.6 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 10.9
vertex 98.2 -52 11.2
vertex 98.9 -53.6 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 18.9
vertex 98.2 -55.2 19.2
vertex 98.2 -55.2 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 18.9
vertex 98.9 -53.6 19.2
vertex 98.2 -55.2 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 18.9
vertex 96.6 -55.9 19.2
vertex 96.6 -55.9 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 18.9
vertex 98.2 -55.2 19.2
vertex 96.6 -55.9 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 18.9
vertex 95 -55.2 19.2
vertex 95 -55.2 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 18.9
vertex 96.6 -55.9 19.2
vertex 95 -55.2 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 18.9
vertex 94.3 -53.6 19.2
vertex 94.3 -53.6 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 18.9
vertex 95 -55.2 19.2
vertex 94.3 -53.6 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 18.9
vertex 95 -52 19.2
vertex 95 -52 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 18.9
vertex 94.3 -53.6 19.2
vertex 95 -52 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 18.9
vertex 96.6 -51.3 19.2
vertex 96.6 -51.3 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 18.9
vertex 95 -52 19.2
vertex 96.6 -51.3 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 18.9
vertex 98.2 -52 19.2
vertex 98.2 -52 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 18.9
vertex 96.6 -51.3 19.2
vertex 98.2 -52 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 18.9
vertex 98.9 -53.6 19.2
vertex 98.9 -53.6 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 18.9
vertex 98.2 -52 19.2
vertex 98.9 -53.6 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.8 -53.6 21.4
vertex 98.1 -55.1 21.7
vertex 98.1 -55.1 21.4
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.8 -53.6 21.4
vertex 98.8 -53.6 21.7
vertex 98.1 -55.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -55.1 21.4
vertex 96.6 -55.8 21.7
vertex 96.6 -55.8 21.4
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.1 -55.1 21.4
vertex 98.1 -55.1 21.7
vertex 96.6 -55.8 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.8 21.4
vertex 95.1 -55.1 21.7
vertex 95.1 -55.1 21.4
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.8 21.4
vertex 96.6 -55.8 21.7
vertex 95.1 -55.1 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -55.1 21.4
vertex 94.4 -53.6 21.7
vertex 94.4 -53.6 21.4
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95.1 -55.1 21.4
vertex 95.1 -55.1 21.7
vertex 94.4 -53.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.4 -53.6 21.4
vertex 95.1 -52.1 21.7
vertex 95.1 -52.1 21.4
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.4 -53.6 21.4
vertex 94.4 -53.6 21.7
vertex 95.1 -52.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -52.1 21.4
vertex 96.6 -51.4 21.7
vertex 96.6 -51.4 21.4
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95.1 -52.1 21.4
vertex 95.1 -52.1 21.7
vertex 96.6 -51.4 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.4 21.4
vertex 98.1 -52.1 21.7
vertex 98.1 -52.1 21.4
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.4 21.4
vertex 96.6 -51.4 21.7
vertex 98.1 -52.1 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -52.1 21.4
vertex 98.8 -53.6 21.7
vertex 98.8 -53.6 21.4
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.1 -52.1 21.4
vertex 98.1 -52.1 21.7
vertex 98.8 -53.6 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 21.7
vertex 98.2 -55.2 22
vertex 98.2 -55.2 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 98.9 -53.6 21.7
vertex 98.9 -53.6 22
vertex 98.2 -55.2 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 21.7
vertex 96.6 -55.9 22
vertex 96.6 -55.9 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.2 -55.2 21.7
vertex 98.2 -55.2 22
vertex 96.6 -55.9 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 21.7
vertex 95 -55.2 22
vertex 95 -55.2 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -55.9 21.7
vertex 96.6 -55.9 22
vertex 95 -55.2 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 21.7
vertex 94.3 -53.6 22
vertex 94.3 -53.6 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 95 -55.2 21.7
vertex 95 -55.2 22
vertex 94.3 -53.6 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 21.7
vertex 95 -52 22
vertex 95 -52 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.3 -53.6 21.7
vertex 94.3 -53.6 22
vertex 95 -52 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 21.7
vertex 96.6 -51.3 22
vertex 96.6 -51.3 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 95 -52 21.7
vertex 95 -52 22
vertex 96.6 -51.3 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 21.7
vertex 98.2 -52 22
vertex 98.2 -52 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.3 21.7
vertex 96.6 -51.3 22
vertex 98.2 -52 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 21.7
vertex 98.9 -53.6 22
vertex 98.9 -53.6 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.2 -52 21.7
vertex 98.2 -52 22
vertex 98.9 -53.6 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -53.6 22
vertex 98.3 -55.3 22.3
vertex 98.3 -55.3 22
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99 -53.6 22
vertex 99 -53.6 22.3
vertex 98.3 -55.3 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -55.3 22
vertex 96.6 -56 22.3
vertex 96.6 -56 22
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -55.3 22
vertex 98.3 -55.3 22.3
vertex 96.6 -56 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -56 22
vertex 94.9 -55.3 22.3
vertex 94.9 -55.3 22
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -56 22
vertex 96.6 -56 22.3
vertex 94.9 -55.3 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -55.3 22
vertex 94.2 -53.6 22.3
vertex 94.2 -53.6 22
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -55.3 22
vertex 94.9 -55.3 22.3
vertex 94.2 -53.6 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -53.6 22
vertex 94.9 -51.9 22.3
vertex 94.9 -51.9 22
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.2 -53.6 22
vertex 94.2 -53.6 22.3
vertex 94.9 -51.9 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -51.9 22
vertex 96.6 -51.2 22.3
vertex 96.6 -51.2 22
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -51.9 22
vertex 94.9 -51.9 22.3
vertex 96.6 -51.2 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.2 22
vertex 98.3 -51.9 22.3
vertex 98.3 -51.9 22
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.2 22
vertex 96.6 -51.2 22.3
vertex 98.3 -51.9 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -51.9 22
vertex 99 -53.6 22.3
vertex 99 -53.6 22
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -51.9 22
vertex 98.3 -51.9 22.3
vertex 99 -53.6 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99.1 -53.6 22.3
vertex 98.3 -55.3 22.8
vertex 98.3 -55.3 22.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 99.1 -53.6 22.3
vertex 99.1 -53.6 22.8
vertex 98.3 -55.3 22.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -55.3 22.3
vertex 96.6 -56 22.8
vertex 96.6 -56 22.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 98.3 -55.3 22.3
vertex 98.3 -55.3 22.8
vertex 96.6 -56 22.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -56 22.3
vertex 94.9 -55.3 22.8
vertex 94.9 -55.3 22.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -56 22.3
vertex 96.6 -56 22.8
vertex 94.9 -55.3 22.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -55.3 22.3
vertex 94.1 -53.6 22.8
vertex 94.1 -53.6 22.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 94.9 -55.3 22.3
vertex 94.9 -55.3 22.8
vertex 94.1 -53.6 22.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.1 -53.6 22.3
vertex 94.9 -51.9 22.8
vertex 94.9 -51.9 22.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 94.1 -53.6 22.3
vertex 94.1 -53.6 22.8
vertex 94.9 -51.9 22.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -51.9 22.3
vertex 96.6 -51.1 22.8
vertex 96.6 -51.1 22.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 94.9 -51.9 22.3
vertex 94.9 -51.9 22.8
vertex 96.6 -51.1 22.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.1 22.3
vertex 98.3 -51.9 22.8
vertex 98.3 -51.9 22.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -51.1 22.3
vertex 96.6 -51.1 22.8
vertex 98.3 -51.9 22.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -51.9 22.3
vertex 99.1 -53.6 22.8
vertex 99.1 -53.6 22.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 98.3 -51.9 22.3
vertex 98.3 -51.9 22.8
vertex 99.1 -53.6 22.8
endloop
endfacet
facet normal 0.9 -0.4 0.3
outer loop
vertex 99 -53.6 22.8
vertex 96.6 -53.6 30.3
vertex 98.3 -55.3 22.8
endloop
endfacet
facet normal 0.4 -0.9 0.3
outer loop
vertex 98.3 -55.3 22.8
vertex 96.6 -53.6 30.3
vertex 96.6 -56 22.8
endloop
endfacet
facet normal -0.4 -0.9 0.3
outer loop
vertex 96.6 -56 22.8
vertex 96.6 -53.6 30.3
vertex 94.9 -55.3 22.8
endloop
endfacet
facet normal -0.9 -0.4 0.3
outer loop
vertex 94.9 -55.3 22.8
vertex 96.6 -53.6 30.3
vertex 94.2 -53.6 22.8
endloop
endfacet
facet normal -0.9 0.4 0.3
outer loop
vertex 94.2 -53.6 22.8
vertex 96.6 -53.6 30.3
vertex 94.9 -51.9 22.8
endloop
endfacet
facet normal -0.4 0.9 0.3
outer loop
vertex 94.9 -51.9 22.8
vertex 96.6 -53.6 30.3
vertex 96.6 -51.2 22.8
endloop
endfacet
facet normal 0.4 0.9 0.3
outer loop
vertex 96.6 -51.2 22.8
vertex 96.6 -53.6 30.3
vertex 98.3 -51.9 22.8
endloop
endfacet
facet normal 0.9 0.4 0.3
outer loop
vertex 98.3 -51.9 22.8
vertex 96.6 -53.6 30.3
vertex 99 -53.6 22.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 96.7 -53.6 30.6
vertex 96.6 -53.6 32
vertex 96.7 -53.7 30.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 96.7 -53.7 30.6
vertex 96.6 -53.6 32
vertex 96.6 -53.7 30.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 96.6 -53.7 30.6
vertex 96.6 -53.6 32
vertex 96.5 -53.7 30.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 96.5 -53.7 30.6
vertex 96.6 -53.6 32
vertex 96.5 -53.6 30.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 96.5 -53.6 30.6
vertex 96.6 -53.6 32
vertex 96.5 -53.5 30.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 96.5 -53.5 30.6
vertex 96.6 -53.6 32
vertex 96.6 -53.5 30.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 96.6 -53.5 30.6
vertex 96.6 -53.6 32
vertex 96.7 -53.5 30.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 96.7 -53.5 30.6
vertex 96.6 -53.6 32
vertex 96.7 -53.6 30.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 0.6 -0.3
vertex 28.7 -0.7 2
vertex 28.7 -0.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 0.6 -0.3
vertex 29.3 0.6 2
vertex 28.7 -0.7 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 -0.3
vertex 27.4 -1.3 2
vertex 27.4 -1.3 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 -0.3
vertex 28.7 -0.7 2
vertex 27.4 -1.3 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.3 -0.3
vertex 26.1 -0.7 2
vertex 26.1 -0.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.3 -0.3
vertex 27.4 -1.3 2
vertex 26.1 -0.7 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 -0.3
vertex 25.5 0.6 2
vertex 25.5 0.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 -0.3
vertex 26.1 -0.7 2
vertex 25.5 0.6 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 0.6 -0.3
vertex 26.1 1.9 2
vertex 26.1 1.9 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 0.6 -0.3
vertex 25.5 0.6 2
vertex 26.1 1.9 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 -0.3
vertex 27.4 2.5 2
vertex 27.4 2.5 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 -0.3
vertex 26.1 1.9 2
vertex 27.4 2.5 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.5 -0.3
vertex 28.7 1.9 2
vertex 28.7 1.9 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.5 -0.3
vertex 27.4 2.5 2
vertex 28.7 1.9 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 -0.3
vertex 29.3 0.6 2
vertex 29.3 0.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 -0.3
vertex 28.7 1.9 2
vertex 29.3 0.6 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29 0.6 -0.3
vertex 28.5 -0.5 21.2
vertex 28.5 -0.5 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29 0.6 -0.3
vertex 29 0.6 21.2
vertex 28.5 -0.5 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.5 -0.5 -0.3
vertex 27.4 -1 21.2
vertex 27.4 -1 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.5 -0.5 -0.3
vertex 28.5 -0.5 21.2
vertex 27.4 -1 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1 -0.3
vertex 26.3 -0.5 21.2
vertex 26.3 -0.5 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1 -0.3
vertex 27.4 -1 21.2
vertex 26.3 -0.5 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.3 -0.5 -0.3
vertex 25.8 0.6 21.2
vertex 25.8 0.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.3 -0.5 -0.3
vertex 26.3 -0.5 21.2
vertex 25.8 0.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 0.6 -0.3
vertex 26.3 1.7 21.2
vertex 26.3 1.7 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 0.6 -0.3
vertex 25.8 0.6 21.2
vertex 26.3 1.7 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.3 1.7 -0.3
vertex 27.4 2.2 21.2
vertex 27.4 2.2 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.3 1.7 -0.3
vertex 26.3 1.7 21.2
vertex 27.4 2.2 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.2 -0.3
vertex 28.5 1.7 21.2
vertex 28.5 1.7 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.2 -0.3
vertex 27.4 2.2 21.2
vertex 28.5 1.7 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.5 1.7 -0.3
vertex 29 0.6 21.2
vertex 29 0.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.5 1.7 -0.3
vertex 28.5 1.7 21.2
vertex 29 0.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 1.9
vertex 28.7 -0.7 2.2
vertex 28.7 -0.7 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 1.9
vertex 29.2 0.6 2.2
vertex 28.7 -0.7 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 1.9
vertex 27.4 -1.2 2.2
vertex 27.4 -1.2 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 1.9
vertex 28.7 -0.7 2.2
vertex 27.4 -1.2 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 1.9
vertex 26.1 -0.7 2.2
vertex 26.1 -0.7 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 1.9
vertex 27.4 -1.2 2.2
vertex 26.1 -0.7 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 1.9
vertex 25.6 0.6 2.2
vertex 25.6 0.6 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 1.9
vertex 26.1 -0.7 2.2
vertex 25.6 0.6 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 1.9
vertex 26.1 1.9 2.2
vertex 26.1 1.9 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 1.9
vertex 25.6 0.6 2.2
vertex 26.1 1.9 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 1.9
vertex 27.4 2.4 2.2
vertex 27.4 2.4 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 1.9
vertex 26.1 1.9 2.2
vertex 27.4 2.4 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 1.9
vertex 28.7 1.9 2.2
vertex 28.7 1.9 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 1.9
vertex 27.4 2.4 2.2
vertex 28.7 1.9 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 1.9
vertex 29.2 0.6 2.2
vertex 29.2 0.6 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 1.9
vertex 28.7 1.9 2.2
vertex 29.2 0.6 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 10.9
vertex 28.7 -0.7 11.2
vertex 28.7 -0.7 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 10.9
vertex 29.2 0.6 11.2
vertex 28.7 -0.7 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 10.9
vertex 27.4 -1.2 11.2
vertex 27.4 -1.2 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 10.9
vertex 28.7 -0.7 11.2
vertex 27.4 -1.2 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 10.9
vertex 26.1 -0.7 11.2
vertex 26.1 -0.7 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 10.9
vertex 27.4 -1.2 11.2
vertex 26.1 -0.7 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 10.9
vertex 25.6 0.6 11.2
vertex 25.6 0.6 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 10.9
vertex 26.1 -0.7 11.2
vertex 25.6 0.6 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 10.9
vertex 26.1 1.9 11.2
vertex 26.1 1.9 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 10.9
vertex 25.6 0.6 11.2
vertex 26.1 1.9 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 10.9
vertex 27.4 2.4 11.2
vertex 27.4 2.4 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 10.9
vertex 26.1 1.9 11.2
vertex 27.4 2.4 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 10.9
vertex 28.7 1.9 11.2
vertex 28.7 1.9 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 10.9
vertex 27.4 2.4 11.2
vertex 28.7 1.9 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 10.9
vertex 29.2 0.6 11.2
vertex 29.2 0.6 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 10.9
vertex 28.7 1.9 11.2
vertex 29.2 0.6 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 18.9
vertex 28.7 -0.7 19.2
vertex 28.7 -0.7 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 18.9
vertex 29.2 0.6 19.2
vertex 28.7 -0.7 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 18.9
vertex 27.4 -1.2 19.2
vertex 27.4 -1.2 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 18.9
vertex 28.7 -0.7 19.2
vertex 27.4 -1.2 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 18.9
vertex 26.1 -0.7 19.2
vertex 26.1 -0.7 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 18.9
vertex 27.4 -1.2 19.2
vertex 26.1 -0.7 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 18.9
vertex 25.6 0.6 19.2
vertex 25.6 0.6 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 18.9
vertex 26.1 -0.7 19.2
vertex 25.6 0.6 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 18.9
vertex 26.1 1.9 19.2
vertex 26.1 1.9 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 18.9
vertex 25.6 0.6 19.2
vertex 26.1 1.9 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 18.9
vertex 27.4 2.4 19.2
vertex 27.4 2.4 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 18.9
vertex 26.1 1.9 19.2
vertex 27.4 2.4 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 18.9
vertex 28.7 1.9 19.2
vertex 28.7 1.9 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 18.9
vertex 27.4 2.4 19.2
vertex 28.7 1.9 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 18.9
vertex 29.2 0.6 19.2
vertex 29.2 0.6 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 18.9
vertex 28.7 1.9 19.2
vertex 29.2 0.6 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 0.6 20.3
vertex 28.6 -0.6 20.6
vertex 28.6 -0.6 20.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 0.6 20.3
vertex 29.1 0.6 20.6
vertex 28.6 -0.6 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.6 20.3
vertex 27.4 -1.1 20.6
vertex 27.4 -1.1 20.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.6 20.3
vertex 28.6 -0.6 20.6
vertex 27.4 -1.1 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.1 20.3
vertex 26.2 -0.6 20.6
vertex 26.2 -0.6 20.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.1 20.3
vertex 27.4 -1.1 20.6
vertex 26.2 -0.6 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.6 20.3
vertex 25.7 0.6 20.6
vertex 25.7 0.6 20.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.6 20.3
vertex 26.2 -0.6 20.6
vertex 25.7 0.6 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 0.6 20.3
vertex 26.2 1.8 20.6
vertex 26.2 1.8 20.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 0.6 20.3
vertex 25.7 0.6 20.6
vertex 26.2 1.8 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.8 20.3
vertex 27.4 2.3 20.6
vertex 27.4 2.3 20.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.8 20.3
vertex 26.2 1.8 20.6
vertex 27.4 2.3 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.3 20.3
vertex 28.6 1.8 20.6
vertex 28.6 1.8 20.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.3 20.3
vertex 27.4 2.3 20.6
vertex 28.6 1.8 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.8 20.3
vertex 29.1 0.6 20.6
vertex 29.1 0.6 20.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.8 20.3
vertex 28.6 1.8 20.6
vertex 29.1 0.6 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 20.6
vertex 28.7 -0.7 20.9
vertex 28.7 -0.7 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 0.6 20.6
vertex 29.2 0.6 20.9
vertex 28.7 -0.7 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 20.6
vertex 27.4 -1.2 20.9
vertex 27.4 -1.2 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 20.6
vertex 28.7 -0.7 20.9
vertex 27.4 -1.2 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 20.6
vertex 26.1 -0.7 20.9
vertex 26.1 -0.7 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.2 20.6
vertex 27.4 -1.2 20.9
vertex 26.1 -0.7 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 20.6
vertex 25.6 0.6 20.9
vertex 25.6 0.6 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 20.6
vertex 26.1 -0.7 20.9
vertex 25.6 0.6 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 20.6
vertex 26.1 1.9 20.9
vertex 26.1 1.9 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 0.6 20.6
vertex 25.6 0.6 20.9
vertex 26.1 1.9 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 20.6
vertex 27.4 2.4 20.9
vertex 27.4 2.4 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 20.6
vertex 26.1 1.9 20.9
vertex 27.4 2.4 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 20.6
vertex 28.7 1.9 20.9
vertex 28.7 1.9 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.4 20.6
vertex 27.4 2.4 20.9
vertex 28.7 1.9 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 20.6
vertex 29.2 0.6 20.9
vertex 29.2 0.6 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 20.6
vertex 28.7 1.9 20.9
vertex 29.2 0.6 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 0.6 20.9
vertex 28.7 -0.7 21.2
vertex 28.7 -0.7 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 0.6 20.9
vertex 29.3 0.6 21.2
vertex 28.7 -0.7 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 20.9
vertex 27.4 -1.3 21.2
vertex 27.4 -1.3 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -0.7 20.9
vertex 28.7 -0.7 21.2
vertex 27.4 -1.3 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.3 20.9
vertex 26.1 -0.7 21.2
vertex 26.1 -0.7 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.3 20.9
vertex 27.4 -1.3 21.2
vertex 26.1 -0.7 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 20.9
vertex 25.5 0.6 21.2
vertex 25.5 0.6 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -0.7 20.9
vertex 26.1 -0.7 21.2
vertex 25.5 0.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 0.6 20.9
vertex 26.1 1.9 21.2
vertex 26.1 1.9 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 0.6 20.9
vertex 25.5 0.6 21.2
vertex 26.1 1.9 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 20.9
vertex 27.4 2.5 21.2
vertex 27.4 2.5 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 1.9 20.9
vertex 26.1 1.9 21.2
vertex 27.4 2.5 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.5 20.9
vertex 28.7 1.9 21.2
vertex 28.7 1.9 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.5 20.9
vertex 27.4 2.5 21.2
vertex 28.7 1.9 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 20.9
vertex 29.3 0.6 21.2
vertex 29.3 0.6 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 1.9 20.9
vertex 28.7 1.9 21.2
vertex 29.3 0.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.4 0.6 21.2
vertex 28.8 -0.8 21.7
vertex 28.8 -0.8 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.4 0.6 21.2
vertex 29.4 0.6 21.7
vertex 28.8 -0.8 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.8 -0.8 21.2
vertex 27.4 -1.3 21.7
vertex 27.4 -1.3 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.8 -0.8 21.2
vertex 28.8 -0.8 21.7
vertex 27.4 -1.3 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.3 21.2
vertex 26 -0.8 21.7
vertex 26 -0.8 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.3 21.2
vertex 27.4 -1.3 21.7
vertex 26 -0.8 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26 -0.8 21.2
vertex 25.5 0.6 21.7
vertex 25.5 0.6 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26 -0.8 21.2
vertex 26 -0.8 21.7
vertex 25.5 0.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 0.6 21.2
vertex 26 2 21.7
vertex 26 2 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 0.6 21.2
vertex 25.5 0.6 21.7
vertex 26 2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26 2 21.2
vertex 27.4 2.6 21.7
vertex 27.4 2.6 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26 2 21.2
vertex 26 2 21.7
vertex 27.4 2.6 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.6 21.2
vertex 28.8 2 21.7
vertex 28.8 2 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.6 21.2
vertex 27.4 2.6 21.7
vertex 28.8 2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.8 2 21.2
vertex 29.4 0.6 21.7
vertex 29.4 0.6 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.8 2 21.2
vertex 28.8 2 21.7
vertex 29.4 0.6 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 0 21.7
vertex 28.6 -0.1 23.2
vertex 28.6 -0.1 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 0 21.7
vertex 28.6 0 23.2
vertex 28.6 -0.1 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.1 21.7
vertex 28.5 -0.2 23.2
vertex 28.5 -0.2 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.1 21.7
vertex 28.6 -0.1 23.2
vertex 28.5 -0.2 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 -0.2 21.7
vertex 28.4 -0.1 23.2
vertex 28.4 -0.1 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 -0.2 21.7
vertex 28.5 -0.2 23.2
vertex 28.4 -0.1 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 -0.1 21.7
vertex 28.4 -0.1 23.2
vertex 28.4 -0.1 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 -0.1 21.7
vertex 28.4 -0.1 23.2
vertex 28.4 -0.1 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 -0.1 21.7
vertex 28.4 0 23.2
vertex 28.4 0 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 -0.1 21.7
vertex 28.4 -0.1 23.2
vertex 28.4 0 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 0 21.7
vertex 28.5 0.1 23.2
vertex 28.5 0.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 0 21.7
vertex 28.4 0 23.2
vertex 28.5 0.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 0.1 21.7
vertex 28.6 0 23.2
vertex 28.6 0 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 0.1 21.7
vertex 28.5 0.1 23.2
vertex 28.6 0 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 0 21.7
vertex 28.6 0 23.2
vertex 28.6 0 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 0 21.7
vertex 28.6 0 23.2
vertex 28.6 0 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 -0.7 21.7
vertex 27.5 -0.8 23.2
vertex 27.5 -0.8 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 -0.7 21.7
vertex 27.5 -0.7 23.2
vertex 27.5 -0.8 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 -0.8 21.7
vertex 27.4 -0.8 23.2
vertex 27.4 -0.8 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 -0.8 21.7
vertex 27.5 -0.8 23.2
vertex 27.4 -0.8 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -0.8 21.7
vertex 27.3 -0.8 23.2
vertex 27.3 -0.8 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -0.8 21.7
vertex 27.4 -0.8 23.2
vertex 27.3 -0.8 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 -0.8 21.7
vertex 27.3 -0.7 23.2
vertex 27.3 -0.7 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 -0.8 21.7
vertex 27.3 -0.8 23.2
vertex 27.3 -0.7 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 -0.7 21.7
vertex 27.3 -0.6 23.2
vertex 27.3 -0.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 -0.7 21.7
vertex 27.3 -0.7 23.2
vertex 27.3 -0.6 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 -0.6 21.7
vertex 27.4 -0.6 23.2
vertex 27.4 -0.6 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 -0.6 21.7
vertex 27.3 -0.6 23.2
vertex 27.4 -0.6 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -0.6 21.7
vertex 27.5 -0.6 23.2
vertex 27.5 -0.6 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -0.6 21.7
vertex 27.4 -0.6 23.2
vertex 27.5 -0.6 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 -0.6 21.7
vertex 27.5 -0.7 23.2
vertex 27.5 -0.7 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 -0.6 21.7
vertex 27.5 -0.6 23.2
vertex 27.5 -0.7 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 0 21.7
vertex 26.4 -0.1 23.2
vertex 26.4 -0.1 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 0 21.7
vertex 26.4 0 23.2
vertex 26.4 -0.1 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 -0.1 21.7
vertex 26.3 -0.2 23.2
vertex 26.3 -0.2 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 -0.1 21.7
vertex 26.4 -0.1 23.2
vertex 26.3 -0.2 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 -0.2 21.7
vertex 26.2 -0.1 23.2
vertex 26.2 -0.1 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 -0.2 21.7
vertex 26.3 -0.2 23.2
vertex 26.2 -0.1 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.1 21.7
vertex 26.2 -0.1 23.2
vertex 26.2 -0.1 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.1 21.7
vertex 26.2 -0.1 23.2
vertex 26.2 -0.1 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -0.1 21.7
vertex 26.2 0 23.2
vertex 26.2 0 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -0.1 21.7
vertex 26.2 -0.1 23.2
vertex 26.2 0 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 0 21.7
vertex 26.3 0.1 23.2
vertex 26.3 0.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 0 21.7
vertex 26.2 0 23.2
vertex 26.3 0.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 0.1 21.7
vertex 26.4 0 23.2
vertex 26.4 0 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 0.1 21.7
vertex 26.3 0.1 23.2
vertex 26.4 0 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 0 21.7
vertex 26.4 0 23.2
vertex 26.4 0 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 0 21.7
vertex 26.4 0 23.2
vertex 26.4 0 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 1.3 21.7
vertex 26.4 1.2 23.2
vertex 26.4 1.2 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 1.3 21.7
vertex 26.4 1.3 23.2
vertex 26.4 1.2 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 1.2 21.7
vertex 26.3 1.1 23.2
vertex 26.3 1.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 1.2 21.7
vertex 26.4 1.2 23.2
vertex 26.3 1.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 1.1 21.7
vertex 26.2 1.2 23.2
vertex 26.2 1.2 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 1.1 21.7
vertex 26.3 1.1 23.2
vertex 26.2 1.2 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 1.2 21.7
vertex 26.2 1.3 23.2
vertex 26.2 1.3 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 1.2 21.7
vertex 26.2 1.2 23.2
vertex 26.2 1.3 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 1.3 21.7
vertex 26.2 1.3 23.2
vertex 26.2 1.3 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 1.3 21.7
vertex 26.2 1.3 23.2
vertex 26.2 1.3 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.3 21.7
vertex 26.3 1.4 23.2
vertex 26.3 1.4 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.3 21.7
vertex 26.2 1.3 23.2
vertex 26.3 1.4 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 1.4 21.7
vertex 26.4 1.3 23.2
vertex 26.4 1.3 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 1.4 21.7
vertex 26.3 1.4 23.2
vertex 26.4 1.3 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 1.3 21.7
vertex 26.4 1.3 23.2
vertex 26.4 1.3 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 1.3 21.7
vertex 26.4 1.3 23.2
vertex 26.4 1.3 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 1.9 21.7
vertex 27.5 1.8 23.2
vertex 27.5 1.8 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 1.9 21.7
vertex 27.5 1.9 23.2
vertex 27.5 1.8 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 1.8 21.7
vertex 27.4 1.8 23.2
vertex 27.4 1.8 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 1.8 21.7
vertex 27.5 1.8 23.2
vertex 27.4 1.8 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 1.8 21.7
vertex 27.3 1.8 23.2
vertex 27.3 1.8 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 1.8 21.7
vertex 27.4 1.8 23.2
vertex 27.3 1.8 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 1.8 21.7
vertex 27.3 1.9 23.2
vertex 27.3 1.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 1.8 21.7
vertex 27.3 1.8 23.2
vertex 27.3 1.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 1.9 21.7
vertex 27.3 2 23.2
vertex 27.3 2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 1.9 21.7
vertex 27.3 1.9 23.2
vertex 27.3 2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 2 21.7
vertex 27.4 2 23.2
vertex 27.4 2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 2 21.7
vertex 27.3 2 23.2
vertex 27.4 2 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2 21.7
vertex 27.5 2 23.2
vertex 27.5 2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2 21.7
vertex 27.4 2 23.2
vertex 27.5 2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 2 21.7
vertex 27.5 1.9 23.2
vertex 27.5 1.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 2 21.7
vertex 27.5 2 23.2
vertex 27.5 1.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 1.3 21.7
vertex 28.6 1.2 23.2
vertex 28.6 1.2 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 1.3 21.7
vertex 28.6 1.3 23.2
vertex 28.6 1.2 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 1.2 21.7
vertex 28.5 1.1 23.2
vertex 28.5 1.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 1.2 21.7
vertex 28.6 1.2 23.2
vertex 28.5 1.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 1.1 21.7
vertex 28.4 1.2 23.2
vertex 28.4 1.2 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 1.1 21.7
vertex 28.5 1.1 23.2
vertex 28.4 1.2 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 1.2 21.7
vertex 28.4 1.3 23.2
vertex 28.4 1.3 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 1.2 21.7
vertex 28.4 1.2 23.2
vertex 28.4 1.3 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 1.3 21.7
vertex 28.4 1.3 23.2
vertex 28.4 1.3 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 1.3 21.7
vertex 28.4 1.3 23.2
vertex 28.4 1.3 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 1.3 21.7
vertex 28.5 1.4 23.2
vertex 28.5 1.4 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 1.3 21.7
vertex 28.4 1.3 23.2
vertex 28.5 1.4 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 1.4 21.7
vertex 28.6 1.3 23.2
vertex 28.6 1.3 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 1.4 21.7
vertex 28.5 1.4 23.2
vertex 28.6 1.3 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.3 21.7
vertex 28.6 1.3 23.2
vertex 28.6 1.3 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.3 21.7
vertex 28.6 1.3 23.2
vertex 28.6 1.3 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 0.6 23.2
vertex 28.6 -0.6 23.5
vertex 28.6 -0.6 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 0.6 23.2
vertex 29.1 0.6 23.5
vertex 28.6 -0.6 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.6 23.2
vertex 27.4 -1.1 23.5
vertex 27.4 -1.1 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.6 23.2
vertex 28.6 -0.6 23.5
vertex 27.4 -1.1 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.1 23.2
vertex 26.2 -0.6 23.5
vertex 26.2 -0.6 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1.1 23.2
vertex 27.4 -1.1 23.5
vertex 26.2 -0.6 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.6 23.2
vertex 25.7 0.6 23.5
vertex 25.7 0.6 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.6 23.2
vertex 26.2 -0.6 23.5
vertex 25.7 0.6 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 0.6 23.2
vertex 26.2 1.8 23.5
vertex 26.2 1.8 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 0.6 23.2
vertex 25.7 0.6 23.5
vertex 26.2 1.8 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.8 23.2
vertex 27.4 2.3 23.5
vertex 27.4 2.3 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.8 23.2
vertex 26.2 1.8 23.5
vertex 27.4 2.3 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.3 23.2
vertex 28.6 1.8 23.5
vertex 28.6 1.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.3 23.2
vertex 27.4 2.3 23.5
vertex 28.6 1.8 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.8 23.2
vertex 29.1 0.6 23.5
vertex 29.1 0.6 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.8 23.2
vertex 28.6 1.8 23.5
vertex 29.1 0.6 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 0.6 23.5
vertex 28.6 -0.6 23.8
vertex 28.6 -0.6 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 0.6 23.5
vertex 29.1 0.6 23.8
vertex 28.6 -0.6 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.6 23.5
vertex 27.4 -1 23.8
vertex 27.4 -1 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -0.6 23.5
vertex 28.6 -0.6 23.8
vertex 27.4 -1 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1 23.5
vertex 26.2 -0.6 23.8
vertex 26.2 -0.6 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -1 23.5
vertex 27.4 -1 23.8
vertex 26.2 -0.6 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.6 23.5
vertex 25.8 0.6 23.8
vertex 25.8 0.6 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -0.6 23.5
vertex 26.2 -0.6 23.8
vertex 25.8 0.6 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 0.6 23.5
vertex 26.2 1.8 23.8
vertex 26.2 1.8 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 0.6 23.5
vertex 25.8 0.6 23.8
vertex 26.2 1.8 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.8 23.5
vertex 27.4 2.3 23.8
vertex 27.4 2.3 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 1.8 23.5
vertex 26.2 1.8 23.8
vertex 27.4 2.3 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.3 23.5
vertex 28.6 1.8 23.8
vertex 28.6 1.8 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 2.3 23.5
vertex 27.4 2.3 23.8
vertex 28.6 1.8 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.8 23.5
vertex 29.1 0.6 23.8
vertex 29.1 0.6 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 1.8 23.5
vertex 28.6 1.8 23.8
vertex 29.1 0.6 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 0.6 23.8
vertex 28.3 -0.3 24.2
vertex 28.3 -0.3 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 0.6 23.8
vertex 28.6 0.6 24.2
vertex 28.3 -0.3 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.3 -0.3 23.8
vertex 27.4 -0.6 24.2
vertex 27.4 -0.6 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.3 -0.3 23.8
vertex 28.3 -0.3 24.2
vertex 27.4 -0.6 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -0.6 23.8
vertex 26.5 -0.3 24.2
vertex 26.5 -0.3 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -0.6 23.8
vertex 27.4 -0.6 24.2
vertex 26.5 -0.3 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.5 -0.3 23.8
vertex 26.2 0.6 24.2
vertex 26.2 0.6 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.5 -0.3 23.8
vertex 26.5 -0.3 24.2
vertex 26.2 0.6 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 0.6 23.8
vertex 26.5 1.5 24.2
vertex 26.5 1.5 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 0.6 23.8
vertex 26.2 0.6 24.2
vertex 26.5 1.5 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.5 1.5 23.8
vertex 27.4 1.8 24.2
vertex 27.4 1.8 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.5 1.5 23.8
vertex 26.5 1.5 24.2
vertex 27.4 1.8 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 1.8 23.8
vertex 28.3 1.5 24.2
vertex 28.3 1.5 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 1.8 23.8
vertex 27.4 1.8 24.2
vertex 28.3 1.5 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.3 1.5 23.8
vertex 28.6 0.6 24.2
vertex 28.6 0.6 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.3 1.5 23.8
vertex 28.3 1.5 24.2
vertex 28.6 0.6 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.3 0.6 24.2
vertex 28 0 24.6
vertex 28 0 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.3 0.6 24.2
vertex 28.3 0.6 24.6
vertex 28 0 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28 0 24.2
vertex 27.4 -0.3 24.6
vertex 27.4 -0.3 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28 0 24.2
vertex 28 0 24.6
vertex 27.4 -0.3 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -0.3 24.2
vertex 26.8 0 24.6
vertex 26.8 0 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -0.3 24.2
vertex 27.4 -0.3 24.6
vertex 26.8 0 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.8 0 24.2
vertex 26.5 0.6 24.6
vertex 26.5 0.6 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.8 0 24.2
vertex 26.8 0 24.6
vertex 26.5 0.6 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.5 0.6 24.2
vertex 26.8 1.2 24.6
vertex 26.8 1.2 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.5 0.6 24.2
vertex 26.5 0.6 24.6
vertex 26.8 1.2 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.8 1.2 24.2
vertex 27.4 1.5 24.6
vertex 27.4 1.5 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.8 1.2 24.2
vertex 26.8 1.2 24.6
vertex 27.4 1.5 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 1.5 24.2
vertex 28 1.2 24.6
vertex 28 1.2 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 1.5 24.2
vertex 27.4 1.5 24.6
vertex 28 1.2 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28 1.2 24.2
vertex 28.3 0.6 24.6
vertex 28.3 0.6 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28 1.2 24.2
vertex 28 1.2 24.6
vertex 28.3 0.6 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.9 0.6 24.6
vertex 27.7 0.3 24.9
vertex 27.7 0.3 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.9 0.6 24.6
vertex 27.9 0.6 24.9
vertex 27.7 0.3 24.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.7 0.3 24.6
vertex 27.4 0.1 24.9
vertex 27.4 0.1 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.7 0.3 24.6
vertex 27.7 0.3 24.9
vertex 27.4 0.1 24.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 0.1 24.6
vertex 27.1 0.3 24.9
vertex 27.1 0.3 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 0.1 24.6
vertex 27.4 0.1 24.9
vertex 27.1 0.3 24.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.1 0.3 24.6
vertex 26.9 0.6 24.9
vertex 26.9 0.6 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.1 0.3 24.6
vertex 27.1 0.3 24.9
vertex 26.9 0.6 24.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.9 0.6 24.6
vertex 27.1 0.9 24.9
vertex 27.1 0.9 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.9 0.6 24.6
vertex 26.9 0.6 24.9
vertex 27.1 0.9 24.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.1 0.9 24.6
vertex 27.4 1.1 24.9
vertex 27.4 1.1 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.1 0.9 24.6
vertex 27.1 0.9 24.9
vertex 27.4 1.1 24.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 1.1 24.6
vertex 27.7 0.9 24.9
vertex 27.7 0.9 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 1.1 24.6
vertex 27.4 1.1 24.9
vertex 27.7 0.9 24.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.7 0.9 24.6
vertex 27.9 0.6 24.9
vertex 27.9 0.6 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.7 0.9 24.6
vertex 27.7 0.9 24.9
vertex 27.9 0.6 24.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.6 0.6 25
vertex 27.6 0.4 25.5
vertex 27.6 0.4 25
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.6 0.6 25
vertex 27.6 0.6 25.5
vertex 27.6 0.4 25.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.6 0.4 25
vertex 27.4 0.4 25.5
vertex 27.4 0.4 25
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.6 0.4 25
vertex 27.6 0.4 25.5
vertex 27.4 0.4 25.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 0.4 25
vertex 27.2 0.4 25.5
vertex 27.2 0.4 25
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 0.4 25
vertex 27.4 0.4 25.5
vertex 27.2 0.4 25.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.2 0.4 25
vertex 27.2 0.6 25.5
vertex 27.2 0.6 25
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.2 0.4 25
vertex 27.2 0.4 25.5
vertex 27.2 0.6 25.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.2 0.6 25
vertex 27.2 0.8 25.5
vertex 27.2 0.8 25
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.2 0.6 25
vertex 27.2 0.6 25.5
vertex 27.2 0.8 25.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.2 0.8 25
vertex 27.4 0.8 25.5
vertex 27.4 0.8 25
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.2 0.8 25
vertex 27.2 0.8 25.5
vertex 27.4 0.8 25.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 0.8 25
vertex 27.6 0.8 25.5
vertex 27.6 0.8 25
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 0.8 25
vertex 27.4 0.8 25.5
vertex 27.6 0.8 25.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.6 0.8 25
vertex 27.6 0.6 25.5
vertex 27.6 0.6 25
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.6 0.8 25
vertex 27.6 0.8 25.5
vertex 27.6 0.6 25.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 0.6 -0.3
vertex 69.9 -0.7 2
vertex 69.9 -0.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 0.6 -0.3
vertex 70.5 0.6 2
vertex 69.9 -0.7 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 -0.3
vertex 68.6 -1.3 2
vertex 68.6 -1.3 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 -0.3
vertex 69.9 -0.7 2
vertex 68.6 -1.3 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.3 -0.3
vertex 67.3 -0.7 2
vertex 67.3 -0.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.3 -0.3
vertex 68.6 -1.3 2
vertex 67.3 -0.7 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 -0.3
vertex 66.7 0.6 2
vertex 66.7 0.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 -0.3
vertex 67.3 -0.7 2
vertex 66.7 0.6 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 0.6 -0.3
vertex 67.3 1.9 2
vertex 67.3 1.9 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 0.6 -0.3
vertex 66.7 0.6 2
vertex 67.3 1.9 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 -0.3
vertex 68.6 2.5 2
vertex 68.6 2.5 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 -0.3
vertex 67.3 1.9 2
vertex 68.6 2.5 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.5 -0.3
vertex 69.9 1.9 2
vertex 69.9 1.9 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.5 -0.3
vertex 68.6 2.5 2
vertex 69.9 1.9 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 -0.3
vertex 70.5 0.6 2
vertex 70.5 0.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 -0.3
vertex 69.9 1.9 2
vertex 70.5 0.6 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.2 0.6 -0.3
vertex 69.7 -0.5 21.2
vertex 69.7 -0.5 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.2 0.6 -0.3
vertex 70.2 0.6 21.2
vertex 69.7 -0.5 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.7 -0.5 -0.3
vertex 68.6 -1 21.2
vertex 68.6 -1 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.7 -0.5 -0.3
vertex 69.7 -0.5 21.2
vertex 68.6 -1 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1 -0.3
vertex 67.5 -0.5 21.2
vertex 67.5 -0.5 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1 -0.3
vertex 68.6 -1 21.2
vertex 67.5 -0.5 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.5 -0.5 -0.3
vertex 67 0.6 21.2
vertex 67 0.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.5 -0.5 -0.3
vertex 67.5 -0.5 21.2
vertex 67 0.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67 0.6 -0.3
vertex 67.5 1.7 21.2
vertex 67.5 1.7 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67 0.6 -0.3
vertex 67 0.6 21.2
vertex 67.5 1.7 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.5 1.7 -0.3
vertex 68.6 2.2 21.2
vertex 68.6 2.2 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.5 1.7 -0.3
vertex 67.5 1.7 21.2
vertex 68.6 2.2 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.2 -0.3
vertex 69.7 1.7 21.2
vertex 69.7 1.7 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.2 -0.3
vertex 68.6 2.2 21.2
vertex 69.7 1.7 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.7 1.7 -0.3
vertex 70.2 0.6 21.2
vertex 70.2 0.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.7 1.7 -0.3
vertex 69.7 1.7 21.2
vertex 70.2 0.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 1.9
vertex 69.9 -0.7 2.2
vertex 69.9 -0.7 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 1.9
vertex 70.4 0.6 2.2
vertex 69.9 -0.7 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 1.9
vertex 68.6 -1.2 2.2
vertex 68.6 -1.2 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 1.9
vertex 69.9 -0.7 2.2
vertex 68.6 -1.2 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 1.9
vertex 67.3 -0.7 2.2
vertex 67.3 -0.7 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 1.9
vertex 68.6 -1.2 2.2
vertex 67.3 -0.7 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 1.9
vertex 66.8 0.6 2.2
vertex 66.8 0.6 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 1.9
vertex 67.3 -0.7 2.2
vertex 66.8 0.6 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 1.9
vertex 67.3 1.9 2.2
vertex 67.3 1.9 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 1.9
vertex 66.8 0.6 2.2
vertex 67.3 1.9 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 1.9
vertex 68.6 2.4 2.2
vertex 68.6 2.4 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 1.9
vertex 67.3 1.9 2.2
vertex 68.6 2.4 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 1.9
vertex 69.9 1.9 2.2
vertex 69.9 1.9 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 1.9
vertex 68.6 2.4 2.2
vertex 69.9 1.9 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 1.9
vertex 70.4 0.6 2.2
vertex 70.4 0.6 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 1.9
vertex 69.9 1.9 2.2
vertex 70.4 0.6 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 10.9
vertex 69.9 -0.7 11.2
vertex 69.9 -0.7 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 10.9
vertex 70.4 0.6 11.2
vertex 69.9 -0.7 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 10.9
vertex 68.6 -1.2 11.2
vertex 68.6 -1.2 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 10.9
vertex 69.9 -0.7 11.2
vertex 68.6 -1.2 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 10.9
vertex 67.3 -0.7 11.2
vertex 67.3 -0.7 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 10.9
vertex 68.6 -1.2 11.2
vertex 67.3 -0.7 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 10.9
vertex 66.8 0.6 11.2
vertex 66.8 0.6 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 10.9
vertex 67.3 -0.7 11.2
vertex 66.8 0.6 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 10.9
vertex 67.3 1.9 11.2
vertex 67.3 1.9 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 10.9
vertex 66.8 0.6 11.2
vertex 67.3 1.9 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 10.9
vertex 68.6 2.4 11.2
vertex 68.6 2.4 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 10.9
vertex 67.3 1.9 11.2
vertex 68.6 2.4 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 10.9
vertex 69.9 1.9 11.2
vertex 69.9 1.9 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 10.9
vertex 68.6 2.4 11.2
vertex 69.9 1.9 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 10.9
vertex 70.4 0.6 11.2
vertex 70.4 0.6 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 10.9
vertex 69.9 1.9 11.2
vertex 70.4 0.6 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 18.9
vertex 69.9 -0.7 19.2
vertex 69.9 -0.7 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 18.9
vertex 70.4 0.6 19.2
vertex 69.9 -0.7 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 18.9
vertex 68.6 -1.2 19.2
vertex 68.6 -1.2 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 18.9
vertex 69.9 -0.7 19.2
vertex 68.6 -1.2 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 18.9
vertex 67.3 -0.7 19.2
vertex 67.3 -0.7 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 18.9
vertex 68.6 -1.2 19.2
vertex 67.3 -0.7 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 18.9
vertex 66.8 0.6 19.2
vertex 66.8 0.6 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 18.9
vertex 67.3 -0.7 19.2
vertex 66.8 0.6 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 18.9
vertex 67.3 1.9 19.2
vertex 67.3 1.9 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 18.9
vertex 66.8 0.6 19.2
vertex 67.3 1.9 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 18.9
vertex 68.6 2.4 19.2
vertex 68.6 2.4 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 18.9
vertex 67.3 1.9 19.2
vertex 68.6 2.4 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 18.9
vertex 69.9 1.9 19.2
vertex 69.9 1.9 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 18.9
vertex 68.6 2.4 19.2
vertex 69.9 1.9 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 18.9
vertex 70.4 0.6 19.2
vertex 70.4 0.6 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 18.9
vertex 69.9 1.9 19.2
vertex 70.4 0.6 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 0.6 20.3
vertex 69.8 -0.6 20.6
vertex 69.8 -0.6 20.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 0.6 20.3
vertex 70.3 0.6 20.6
vertex 69.8 -0.6 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.6 20.3
vertex 68.6 -1.1 20.6
vertex 68.6 -1.1 20.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.6 20.3
vertex 69.8 -0.6 20.6
vertex 68.6 -1.1 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.1 20.3
vertex 67.4 -0.6 20.6
vertex 67.4 -0.6 20.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.1 20.3
vertex 68.6 -1.1 20.6
vertex 67.4 -0.6 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.6 20.3
vertex 66.9 0.6 20.6
vertex 66.9 0.6 20.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.6 20.3
vertex 67.4 -0.6 20.6
vertex 66.9 0.6 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 0.6 20.3
vertex 67.4 1.8 20.6
vertex 67.4 1.8 20.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 0.6 20.3
vertex 66.9 0.6 20.6
vertex 67.4 1.8 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.8 20.3
vertex 68.6 2.3 20.6
vertex 68.6 2.3 20.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.8 20.3
vertex 67.4 1.8 20.6
vertex 68.6 2.3 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.3 20.3
vertex 69.8 1.8 20.6
vertex 69.8 1.8 20.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.3 20.3
vertex 68.6 2.3 20.6
vertex 69.8 1.8 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.8 20.3
vertex 70.3 0.6 20.6
vertex 70.3 0.6 20.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.8 20.3
vertex 69.8 1.8 20.6
vertex 70.3 0.6 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 20.6
vertex 69.9 -0.7 20.9
vertex 69.9 -0.7 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 0.6 20.6
vertex 70.4 0.6 20.9
vertex 69.9 -0.7 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 20.6
vertex 68.6 -1.2 20.9
vertex 68.6 -1.2 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 20.6
vertex 69.9 -0.7 20.9
vertex 68.6 -1.2 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 20.6
vertex 67.3 -0.7 20.9
vertex 67.3 -0.7 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.2 20.6
vertex 68.6 -1.2 20.9
vertex 67.3 -0.7 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 20.6
vertex 66.8 0.6 20.9
vertex 66.8 0.6 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 20.6
vertex 67.3 -0.7 20.9
vertex 66.8 0.6 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 20.6
vertex 67.3 1.9 20.9
vertex 67.3 1.9 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 0.6 20.6
vertex 66.8 0.6 20.9
vertex 67.3 1.9 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 20.6
vertex 68.6 2.4 20.9
vertex 68.6 2.4 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 20.6
vertex 67.3 1.9 20.9
vertex 68.6 2.4 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 20.6
vertex 69.9 1.9 20.9
vertex 69.9 1.9 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.4 20.6
vertex 68.6 2.4 20.9
vertex 69.9 1.9 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 20.6
vertex 70.4 0.6 20.9
vertex 70.4 0.6 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 20.6
vertex 69.9 1.9 20.9
vertex 70.4 0.6 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 0.6 20.9
vertex 69.9 -0.7 21.2
vertex 69.9 -0.7 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 0.6 20.9
vertex 70.5 0.6 21.2
vertex 69.9 -0.7 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 20.9
vertex 68.6 -1.3 21.2
vertex 68.6 -1.3 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -0.7 20.9
vertex 69.9 -0.7 21.2
vertex 68.6 -1.3 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.3 20.9
vertex 67.3 -0.7 21.2
vertex 67.3 -0.7 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.3 20.9
vertex 68.6 -1.3 21.2
vertex 67.3 -0.7 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 20.9
vertex 66.7 0.6 21.2
vertex 66.7 0.6 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -0.7 20.9
vertex 67.3 -0.7 21.2
vertex 66.7 0.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 0.6 20.9
vertex 67.3 1.9 21.2
vertex 67.3 1.9 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 0.6 20.9
vertex 66.7 0.6 21.2
vertex 67.3 1.9 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 20.9
vertex 68.6 2.5 21.2
vertex 68.6 2.5 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 1.9 20.9
vertex 67.3 1.9 21.2
vertex 68.6 2.5 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.5 20.9
vertex 69.9 1.9 21.2
vertex 69.9 1.9 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.5 20.9
vertex 68.6 2.5 21.2
vertex 69.9 1.9 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 20.9
vertex 70.5 0.6 21.2
vertex 70.5 0.6 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 1.9 20.9
vertex 69.9 1.9 21.2
vertex 70.5 0.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.6 0.6 21.2
vertex 70 -0.8 21.7
vertex 70 -0.8 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.6 0.6 21.2
vertex 70.6 0.6 21.7
vertex 70 -0.8 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 70 -0.8 21.2
vertex 68.6 -1.3 21.7
vertex 68.6 -1.3 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 70 -0.8 21.2
vertex 70 -0.8 21.7
vertex 68.6 -1.3 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.3 21.2
vertex 67.2 -0.8 21.7
vertex 67.2 -0.8 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.3 21.2
vertex 68.6 -1.3 21.7
vertex 67.2 -0.8 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.2 -0.8 21.2
vertex 66.6 0.6 21.7
vertex 66.6 0.6 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.2 -0.8 21.2
vertex 67.2 -0.8 21.7
vertex 66.6 0.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.6 0.6 21.2
vertex 67.2 2 21.7
vertex 67.2 2 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.6 0.6 21.2
vertex 66.6 0.6 21.7
vertex 67.2 2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.2 2 21.2
vertex 68.6 2.6 21.7
vertex 68.6 2.6 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.2 2 21.2
vertex 67.2 2 21.7
vertex 68.6 2.6 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.6 21.2
vertex 70 2 21.7
vertex 70 2 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.6 21.2
vertex 68.6 2.6 21.7
vertex 70 2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 70 2 21.2
vertex 70.6 0.6 21.7
vertex 70.6 0.6 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 70 2 21.2
vertex 70 2 21.7
vertex 70.6 0.6 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 0 21.7
vertex 69.8 -0.1 23.2
vertex 69.8 -0.1 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 0 21.7
vertex 69.8 0 23.2
vertex 69.8 -0.1 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.1 21.7
vertex 69.7 -0.2 23.2
vertex 69.7 -0.2 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.1 21.7
vertex 69.8 -0.1 23.2
vertex 69.7 -0.2 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 -0.2 21.7
vertex 69.6 -0.1 23.2
vertex 69.6 -0.1 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 -0.2 21.7
vertex 69.7 -0.2 23.2
vertex 69.6 -0.1 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 -0.1 21.7
vertex 69.6 -0.1 23.2
vertex 69.6 -0.1 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 -0.1 21.7
vertex 69.6 -0.1 23.2
vertex 69.6 -0.1 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 -0.1 21.7
vertex 69.6 0 23.2
vertex 69.6 0 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 -0.1 21.7
vertex 69.6 -0.1 23.2
vertex 69.6 0 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 0 21.7
vertex 69.7 0.1 23.2
vertex 69.7 0.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 0 21.7
vertex 69.6 0 23.2
vertex 69.7 0.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 0.1 21.7
vertex 69.8 0 23.2
vertex 69.8 0 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 0.1 21.7
vertex 69.7 0.1 23.2
vertex 69.8 0 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 0 21.7
vertex 69.8 0 23.2
vertex 69.8 0 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 0 21.7
vertex 69.8 0 23.2
vertex 69.8 0 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 -0.7 21.7
vertex 68.7 -0.8 23.2
vertex 68.7 -0.8 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 -0.7 21.7
vertex 68.7 -0.7 23.2
vertex 68.7 -0.8 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 -0.8 21.7
vertex 68.6 -0.8 23.2
vertex 68.6 -0.8 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 -0.8 21.7
vertex 68.7 -0.8 23.2
vertex 68.6 -0.8 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -0.8 21.7
vertex 68.5 -0.8 23.2
vertex 68.5 -0.8 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -0.8 21.7
vertex 68.6 -0.8 23.2
vertex 68.5 -0.8 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 -0.8 21.7
vertex 68.5 -0.7 23.2
vertex 68.5 -0.7 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 -0.8 21.7
vertex 68.5 -0.8 23.2
vertex 68.5 -0.7 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 -0.7 21.7
vertex 68.5 -0.6 23.2
vertex 68.5 -0.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 -0.7 21.7
vertex 68.5 -0.7 23.2
vertex 68.5 -0.6 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 -0.6 21.7
vertex 68.6 -0.6 23.2
vertex 68.6 -0.6 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 -0.6 21.7
vertex 68.5 -0.6 23.2
vertex 68.6 -0.6 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -0.6 21.7
vertex 68.7 -0.6 23.2
vertex 68.7 -0.6 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -0.6 21.7
vertex 68.6 -0.6 23.2
vertex 68.7 -0.6 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 -0.6 21.7
vertex 68.7 -0.7 23.2
vertex 68.7 -0.7 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 -0.6 21.7
vertex 68.7 -0.6 23.2
vertex 68.7 -0.7 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 0 21.7
vertex 67.6 -0.1 23.2
vertex 67.6 -0.1 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 0 21.7
vertex 67.6 0 23.2
vertex 67.6 -0.1 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 -0.1 21.7
vertex 67.5 -0.2 23.2
vertex 67.5 -0.2 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 -0.1 21.7
vertex 67.6 -0.1 23.2
vertex 67.5 -0.2 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 -0.2 21.7
vertex 67.4 -0.1 23.2
vertex 67.4 -0.1 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 -0.2 21.7
vertex 67.5 -0.2 23.2
vertex 67.4 -0.1 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.1 21.7
vertex 67.4 -0.1 23.2
vertex 67.4 -0.1 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.1 21.7
vertex 67.4 -0.1 23.2
vertex 67.4 -0.1 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -0.1 21.7
vertex 67.4 0 23.2
vertex 67.4 0 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -0.1 21.7
vertex 67.4 -0.1 23.2
vertex 67.4 0 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 0 21.7
vertex 67.5 0.1 23.2
vertex 67.5 0.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 0 21.7
vertex 67.4 0 23.2
vertex 67.5 0.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 0.1 21.7
vertex 67.6 0 23.2
vertex 67.6 0 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 0.1 21.7
vertex 67.5 0.1 23.2
vertex 67.6 0 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 0 21.7
vertex 67.6 0 23.2
vertex 67.6 0 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 0 21.7
vertex 67.6 0 23.2
vertex 67.6 0 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 1.3 21.7
vertex 67.6 1.2 23.2
vertex 67.6 1.2 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 1.3 21.7
vertex 67.6 1.3 23.2
vertex 67.6 1.2 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 1.2 21.7
vertex 67.5 1.1 23.2
vertex 67.5 1.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 1.2 21.7
vertex 67.6 1.2 23.2
vertex 67.5 1.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 1.1 21.7
vertex 67.4 1.2 23.2
vertex 67.4 1.2 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 1.1 21.7
vertex 67.5 1.1 23.2
vertex 67.4 1.2 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 1.2 21.7
vertex 67.4 1.3 23.2
vertex 67.4 1.3 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 1.2 21.7
vertex 67.4 1.2 23.2
vertex 67.4 1.3 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 1.3 21.7
vertex 67.4 1.3 23.2
vertex 67.4 1.3 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 1.3 21.7
vertex 67.4 1.3 23.2
vertex 67.4 1.3 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.3 21.7
vertex 67.5 1.4 23.2
vertex 67.5 1.4 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.3 21.7
vertex 67.4 1.3 23.2
vertex 67.5 1.4 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 1.4 21.7
vertex 67.6 1.3 23.2
vertex 67.6 1.3 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 1.4 21.7
vertex 67.5 1.4 23.2
vertex 67.6 1.3 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 1.3 21.7
vertex 67.6 1.3 23.2
vertex 67.6 1.3 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 1.3 21.7
vertex 67.6 1.3 23.2
vertex 67.6 1.3 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 1.9 21.7
vertex 68.7 1.8 23.2
vertex 68.7 1.8 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 1.9 21.7
vertex 68.7 1.9 23.2
vertex 68.7 1.8 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 1.8 21.7
vertex 68.6 1.8 23.2
vertex 68.6 1.8 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 1.8 21.7
vertex 68.7 1.8 23.2
vertex 68.6 1.8 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 1.8 21.7
vertex 68.5 1.8 23.2
vertex 68.5 1.8 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 1.8 21.7
vertex 68.6 1.8 23.2
vertex 68.5 1.8 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 1.8 21.7
vertex 68.5 1.9 23.2
vertex 68.5 1.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 1.8 21.7
vertex 68.5 1.8 23.2
vertex 68.5 1.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 1.9 21.7
vertex 68.5 2 23.2
vertex 68.5 2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 1.9 21.7
vertex 68.5 1.9 23.2
vertex 68.5 2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 2 21.7
vertex 68.6 2 23.2
vertex 68.6 2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 2 21.7
vertex 68.5 2 23.2
vertex 68.6 2 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2 21.7
vertex 68.7 2 23.2
vertex 68.7 2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2 21.7
vertex 68.6 2 23.2
vertex 68.7 2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 2 21.7
vertex 68.7 1.9 23.2
vertex 68.7 1.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 2 21.7
vertex 68.7 2 23.2
vertex 68.7 1.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 1.3 21.7
vertex 69.8 1.2 23.2
vertex 69.8 1.2 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 1.3 21.7
vertex 69.8 1.3 23.2
vertex 69.8 1.2 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 1.2 21.7
vertex 69.7 1.1 23.2
vertex 69.7 1.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 1.2 21.7
vertex 69.8 1.2 23.2
vertex 69.7 1.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 1.1 21.7
vertex 69.6 1.2 23.2
vertex 69.6 1.2 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 1.1 21.7
vertex 69.7 1.1 23.2
vertex 69.6 1.2 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 1.2 21.7
vertex 69.6 1.3 23.2
vertex 69.6 1.3 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 1.2 21.7
vertex 69.6 1.2 23.2
vertex 69.6 1.3 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 1.3 21.7
vertex 69.6 1.3 23.2
vertex 69.6 1.3 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 1.3 21.7
vertex 69.6 1.3 23.2
vertex 69.6 1.3 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 1.3 21.7
vertex 69.7 1.4 23.2
vertex 69.7 1.4 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 1.3 21.7
vertex 69.6 1.3 23.2
vertex 69.7 1.4 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 1.4 21.7
vertex 69.8 1.3 23.2
vertex 69.8 1.3 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 1.4 21.7
vertex 69.7 1.4 23.2
vertex 69.8 1.3 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.3 21.7
vertex 69.8 1.3 23.2
vertex 69.8 1.3 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.3 21.7
vertex 69.8 1.3 23.2
vertex 69.8 1.3 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 0.6 23.2
vertex 69.8 -0.6 23.5
vertex 69.8 -0.6 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 0.6 23.2
vertex 70.3 0.6 23.5
vertex 69.8 -0.6 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.6 23.2
vertex 68.6 -1.1 23.5
vertex 68.6 -1.1 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.6 23.2
vertex 69.8 -0.6 23.5
vertex 68.6 -1.1 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.1 23.2
vertex 67.4 -0.6 23.5
vertex 67.4 -0.6 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1.1 23.2
vertex 68.6 -1.1 23.5
vertex 67.4 -0.6 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.6 23.2
vertex 66.9 0.6 23.5
vertex 66.9 0.6 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.6 23.2
vertex 67.4 -0.6 23.5
vertex 66.9 0.6 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 0.6 23.2
vertex 67.4 1.8 23.5
vertex 67.4 1.8 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 0.6 23.2
vertex 66.9 0.6 23.5
vertex 67.4 1.8 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.8 23.2
vertex 68.6 2.3 23.5
vertex 68.6 2.3 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.8 23.2
vertex 67.4 1.8 23.5
vertex 68.6 2.3 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.3 23.2
vertex 69.8 1.8 23.5
vertex 69.8 1.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.3 23.2
vertex 68.6 2.3 23.5
vertex 69.8 1.8 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.8 23.2
vertex 70.3 0.6 23.5
vertex 70.3 0.6 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.8 23.2
vertex 69.8 1.8 23.5
vertex 70.3 0.6 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 0.6 23.5
vertex 69.8 -0.6 23.8
vertex 69.8 -0.6 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 0.6 23.5
vertex 70.3 0.6 23.8
vertex 69.8 -0.6 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.6 23.5
vertex 68.6 -1 23.8
vertex 68.6 -1 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -0.6 23.5
vertex 69.8 -0.6 23.8
vertex 68.6 -1 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1 23.5
vertex 67.4 -0.6 23.8
vertex 67.4 -0.6 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -1 23.5
vertex 68.6 -1 23.8
vertex 67.4 -0.6 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.6 23.5
vertex 66.9 0.6 23.8
vertex 66.9 0.6 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -0.6 23.5
vertex 67.4 -0.6 23.8
vertex 66.9 0.6 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 0.6 23.5
vertex 67.4 1.8 23.8
vertex 67.4 1.8 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 0.6 23.5
vertex 66.9 0.6 23.8
vertex 67.4 1.8 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.8 23.5
vertex 68.6 2.3 23.8
vertex 68.6 2.3 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 1.8 23.5
vertex 67.4 1.8 23.8
vertex 68.6 2.3 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.3 23.5
vertex 69.8 1.8 23.8
vertex 69.8 1.8 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 2.3 23.5
vertex 68.6 2.3 23.8
vertex 69.8 1.8 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.8 23.5
vertex 70.3 0.6 23.8
vertex 70.3 0.6 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 1.8 23.5
vertex 69.8 1.8 23.8
vertex 70.3 0.6 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 0.6 23.8
vertex 69.5 -0.3 24.2
vertex 69.5 -0.3 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 0.6 23.8
vertex 69.8 0.6 24.2
vertex 69.5 -0.3 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.5 -0.3 23.8
vertex 68.6 -0.6 24.2
vertex 68.6 -0.6 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.5 -0.3 23.8
vertex 69.5 -0.3 24.2
vertex 68.6 -0.6 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -0.6 23.8
vertex 67.7 -0.3 24.2
vertex 67.7 -0.3 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -0.6 23.8
vertex 68.6 -0.6 24.2
vertex 67.7 -0.3 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.7 -0.3 23.8
vertex 67.4 0.6 24.2
vertex 67.4 0.6 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.7 -0.3 23.8
vertex 67.7 -0.3 24.2
vertex 67.4 0.6 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 0.6 23.8
vertex 67.7 1.5 24.2
vertex 67.7 1.5 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 0.6 23.8
vertex 67.4 0.6 24.2
vertex 67.7 1.5 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.7 1.5 23.8
vertex 68.6 1.8 24.2
vertex 68.6 1.8 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.7 1.5 23.8
vertex 67.7 1.5 24.2
vertex 68.6 1.8 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 1.8 23.8
vertex 69.5 1.5 24.2
vertex 69.5 1.5 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 1.8 23.8
vertex 68.6 1.8 24.2
vertex 69.5 1.5 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.5 1.5 23.8
vertex 69.8 0.6 24.2
vertex 69.8 0.6 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.5 1.5 23.8
vertex 69.5 1.5 24.2
vertex 69.8 0.6 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.5 0.6 24.2
vertex 69.2 0 24.6
vertex 69.2 0 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.5 0.6 24.2
vertex 69.5 0.6 24.6
vertex 69.2 0 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.2 0 24.2
vertex 68.6 -0.3 24.6
vertex 68.6 -0.3 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.2 0 24.2
vertex 69.2 0 24.6
vertex 68.6 -0.3 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -0.3 24.2
vertex 68 0 24.6
vertex 68 0 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -0.3 24.2
vertex 68.6 -0.3 24.6
vertex 68 0 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68 0 24.2
vertex 67.7 0.6 24.6
vertex 67.7 0.6 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68 0 24.2
vertex 68 0 24.6
vertex 67.7 0.6 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.7 0.6 24.2
vertex 68 1.2 24.6
vertex 68 1.2 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.7 0.6 24.2
vertex 67.7 0.6 24.6
vertex 68 1.2 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68 1.2 24.2
vertex 68.6 1.5 24.6
vertex 68.6 1.5 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68 1.2 24.2
vertex 68 1.2 24.6
vertex 68.6 1.5 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 1.5 24.2
vertex 69.2 1.2 24.6
vertex 69.2 1.2 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 1.5 24.2
vertex 68.6 1.5 24.6
vertex 69.2 1.2 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.2 1.2 24.2
vertex 69.5 0.6 24.6
vertex 69.5 0.6 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.2 1.2 24.2
vertex 69.2 1.2 24.6
vertex 69.5 0.6 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.1 0.6 24.6
vertex 68.9 0.3 24.9
vertex 68.9 0.3 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.1 0.6 24.6
vertex 69.1 0.6 24.9
vertex 68.9 0.3 24.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.9 0.3 24.6
vertex 68.6 0.1 24.9
vertex 68.6 0.1 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.9 0.3 24.6
vertex 68.9 0.3 24.9
vertex 68.6 0.1 24.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 0.1 24.6
vertex 68.3 0.3 24.9
vertex 68.3 0.3 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 0.1 24.6
vertex 68.6 0.1 24.9
vertex 68.3 0.3 24.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.3 0.3 24.6
vertex 68.1 0.6 24.9
vertex 68.1 0.6 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.3 0.3 24.6
vertex 68.3 0.3 24.9
vertex 68.1 0.6 24.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.1 0.6 24.6
vertex 68.3 0.9 24.9
vertex 68.3 0.9 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.1 0.6 24.6
vertex 68.1 0.6 24.9
vertex 68.3 0.9 24.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.3 0.9 24.6
vertex 68.6 1.1 24.9
vertex 68.6 1.1 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.3 0.9 24.6
vertex 68.3 0.9 24.9
vertex 68.6 1.1 24.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 1.1 24.6
vertex 68.9 0.9 24.9
vertex 68.9 0.9 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 1.1 24.6
vertex 68.6 1.1 24.9
vertex 68.9 0.9 24.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.9 0.9 24.6
vertex 69.1 0.6 24.9
vertex 69.1 0.6 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.9 0.9 24.6
vertex 68.9 0.9 24.9
vertex 69.1 0.6 24.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.8 0.6 25
vertex 68.8 0.4 25.5
vertex 68.8 0.4 25
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.8 0.6 25
vertex 68.8 0.6 25.5
vertex 68.8 0.4 25.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.8 0.4 25
vertex 68.6 0.4 25.5
vertex 68.6 0.4 25
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.8 0.4 25
vertex 68.8 0.4 25.5
vertex 68.6 0.4 25.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 0.4 25
vertex 68.4 0.4 25.5
vertex 68.4 0.4 25
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 0.4 25
vertex 68.6 0.4 25.5
vertex 68.4 0.4 25.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.4 0.4 25
vertex 68.4 0.6 25.5
vertex 68.4 0.6 25
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.4 0.4 25
vertex 68.4 0.4 25.5
vertex 68.4 0.6 25.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.4 0.6 25
vertex 68.4 0.8 25.5
vertex 68.4 0.8 25
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.4 0.6 25
vertex 68.4 0.6 25.5
vertex 68.4 0.8 25.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.4 0.8 25
vertex 68.6 0.8 25.5
vertex 68.6 0.8 25
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.4 0.8 25
vertex 68.4 0.8 25.5
vertex 68.6 0.8 25.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 0.8 25
vertex 68.8 0.8 25.5
vertex 68.8 0.8 25
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 0.8 25
vertex 68.6 0.8 25.5
vertex 68.8 0.8 25.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.8 0.8 25
vertex 68.8 0.6 25.5
vertex 68.8 0.6 25
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.8 0.8 25
vertex 68.8 0.8 25.5
vertex 68.8 0.6 25.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 -56.6 -0.3
vertex 28.7 -57.9 2
vertex 28.7 -57.9 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 -56.6 -0.3
vertex 29.3 -56.6 2
vertex 28.7 -57.9 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 -0.3
vertex 27.4 -58.5 2
vertex 27.4 -58.5 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 -0.3
vertex 28.7 -57.9 2
vertex 27.4 -58.5 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.5 -0.3
vertex 26.1 -57.9 2
vertex 26.1 -57.9 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.5 -0.3
vertex 27.4 -58.5 2
vertex 26.1 -57.9 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 -0.3
vertex 25.5 -56.6 2
vertex 25.5 -56.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 -0.3
vertex 26.1 -57.9 2
vertex 25.5 -56.6 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 -56.6 -0.3
vertex 26.1 -55.3 2
vertex 26.1 -55.3 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 -56.6 -0.3
vertex 25.5 -56.6 2
vertex 26.1 -55.3 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 -0.3
vertex 27.4 -54.7 2
vertex 27.4 -54.7 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 -0.3
vertex 26.1 -55.3 2
vertex 27.4 -54.7 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.7 -0.3
vertex 28.7 -55.3 2
vertex 28.7 -55.3 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.7 -0.3
vertex 27.4 -54.7 2
vertex 28.7 -55.3 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 -0.3
vertex 29.3 -56.6 2
vertex 29.3 -56.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 -0.3
vertex 28.7 -55.3 2
vertex 29.3 -56.6 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29 -56.6 -0.3
vertex 28.5 -57.7 21.2
vertex 28.5 -57.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29 -56.6 -0.3
vertex 29 -56.6 21.2
vertex 28.5 -57.7 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.5 -57.7 -0.3
vertex 27.4 -58.2 21.2
vertex 27.4 -58.2 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.5 -57.7 -0.3
vertex 28.5 -57.7 21.2
vertex 27.4 -58.2 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.2 -0.3
vertex 26.3 -57.7 21.2
vertex 26.3 -57.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.2 -0.3
vertex 27.4 -58.2 21.2
vertex 26.3 -57.7 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.3 -57.7 -0.3
vertex 25.8 -56.6 21.2
vertex 25.8 -56.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.3 -57.7 -0.3
vertex 26.3 -57.7 21.2
vertex 25.8 -56.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 -56.6 -0.3
vertex 26.3 -55.5 21.2
vertex 26.3 -55.5 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 -56.6 -0.3
vertex 25.8 -56.6 21.2
vertex 26.3 -55.5 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.3 -55.5 -0.3
vertex 27.4 -55 21.2
vertex 27.4 -55 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.3 -55.5 -0.3
vertex 26.3 -55.5 21.2
vertex 27.4 -55 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55 -0.3
vertex 28.5 -55.5 21.2
vertex 28.5 -55.5 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55 -0.3
vertex 27.4 -55 21.2
vertex 28.5 -55.5 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.5 -55.5 -0.3
vertex 29 -56.6 21.2
vertex 29 -56.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.5 -55.5 -0.3
vertex 28.5 -55.5 21.2
vertex 29 -56.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 1.9
vertex 28.7 -57.9 2.2
vertex 28.7 -57.9 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 1.9
vertex 29.2 -56.6 2.2
vertex 28.7 -57.9 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 1.9
vertex 27.4 -58.4 2.2
vertex 27.4 -58.4 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 1.9
vertex 28.7 -57.9 2.2
vertex 27.4 -58.4 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 1.9
vertex 26.1 -57.9 2.2
vertex 26.1 -57.9 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 1.9
vertex 27.4 -58.4 2.2
vertex 26.1 -57.9 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 1.9
vertex 25.6 -56.6 2.2
vertex 25.6 -56.6 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 1.9
vertex 26.1 -57.9 2.2
vertex 25.6 -56.6 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 1.9
vertex 26.1 -55.3 2.2
vertex 26.1 -55.3 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 1.9
vertex 25.6 -56.6 2.2
vertex 26.1 -55.3 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 1.9
vertex 27.4 -54.8 2.2
vertex 27.4 -54.8 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 1.9
vertex 26.1 -55.3 2.2
vertex 27.4 -54.8 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 1.9
vertex 28.7 -55.3 2.2
vertex 28.7 -55.3 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 1.9
vertex 27.4 -54.8 2.2
vertex 28.7 -55.3 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 1.9
vertex 29.2 -56.6 2.2
vertex 29.2 -56.6 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 1.9
vertex 28.7 -55.3 2.2
vertex 29.2 -56.6 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 10.9
vertex 28.7 -57.9 11.2
vertex 28.7 -57.9 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 10.9
vertex 29.2 -56.6 11.2
vertex 28.7 -57.9 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 10.9
vertex 27.4 -58.4 11.2
vertex 27.4 -58.4 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 10.9
vertex 28.7 -57.9 11.2
vertex 27.4 -58.4 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 10.9
vertex 26.1 -57.9 11.2
vertex 26.1 -57.9 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 10.9
vertex 27.4 -58.4 11.2
vertex 26.1 -57.9 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 10.9
vertex 25.6 -56.6 11.2
vertex 25.6 -56.6 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 10.9
vertex 26.1 -57.9 11.2
vertex 25.6 -56.6 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 10.9
vertex 26.1 -55.3 11.2
vertex 26.1 -55.3 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 10.9
vertex 25.6 -56.6 11.2
vertex 26.1 -55.3 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 10.9
vertex 27.4 -54.8 11.2
vertex 27.4 -54.8 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 10.9
vertex 26.1 -55.3 11.2
vertex 27.4 -54.8 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 10.9
vertex 28.7 -55.3 11.2
vertex 28.7 -55.3 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 10.9
vertex 27.4 -54.8 11.2
vertex 28.7 -55.3 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 10.9
vertex 29.2 -56.6 11.2
vertex 29.2 -56.6 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 10.9
vertex 28.7 -55.3 11.2
vertex 29.2 -56.6 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 18.9
vertex 28.7 -57.9 19.2
vertex 28.7 -57.9 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 18.9
vertex 29.2 -56.6 19.2
vertex 28.7 -57.9 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 18.9
vertex 27.4 -58.4 19.2
vertex 27.4 -58.4 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 18.9
vertex 28.7 -57.9 19.2
vertex 27.4 -58.4 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 18.9
vertex 26.1 -57.9 19.2
vertex 26.1 -57.9 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 18.9
vertex 27.4 -58.4 19.2
vertex 26.1 -57.9 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 18.9
vertex 25.6 -56.6 19.2
vertex 25.6 -56.6 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 18.9
vertex 26.1 -57.9 19.2
vertex 25.6 -56.6 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 18.9
vertex 26.1 -55.3 19.2
vertex 26.1 -55.3 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 18.9
vertex 25.6 -56.6 19.2
vertex 26.1 -55.3 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 18.9
vertex 27.4 -54.8 19.2
vertex 27.4 -54.8 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 18.9
vertex 26.1 -55.3 19.2
vertex 27.4 -54.8 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 18.9
vertex 28.7 -55.3 19.2
vertex 28.7 -55.3 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 18.9
vertex 27.4 -54.8 19.2
vertex 28.7 -55.3 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 18.9
vertex 29.2 -56.6 19.2
vertex 29.2 -56.6 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 18.9
vertex 28.7 -55.3 19.2
vertex 29.2 -56.6 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 -56.6 20.3
vertex 28.6 -57.8 20.6
vertex 28.6 -57.8 20.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 -56.6 20.3
vertex 29.1 -56.6 20.6
vertex 28.6 -57.8 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.8 20.3
vertex 27.4 -58.3 20.6
vertex 27.4 -58.3 20.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.8 20.3
vertex 28.6 -57.8 20.6
vertex 27.4 -58.3 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.3 20.3
vertex 26.2 -57.8 20.6
vertex 26.2 -57.8 20.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.3 20.3
vertex 27.4 -58.3 20.6
vertex 26.2 -57.8 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.8 20.3
vertex 25.7 -56.6 20.6
vertex 25.7 -56.6 20.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.8 20.3
vertex 26.2 -57.8 20.6
vertex 25.7 -56.6 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 -56.6 20.3
vertex 26.2 -55.4 20.6
vertex 26.2 -55.4 20.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 -56.6 20.3
vertex 25.7 -56.6 20.6
vertex 26.2 -55.4 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.4 20.3
vertex 27.4 -54.9 20.6
vertex 27.4 -54.9 20.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.4 20.3
vertex 26.2 -55.4 20.6
vertex 27.4 -54.9 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.9 20.3
vertex 28.6 -55.4 20.6
vertex 28.6 -55.4 20.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.9 20.3
vertex 27.4 -54.9 20.6
vertex 28.6 -55.4 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.4 20.3
vertex 29.1 -56.6 20.6
vertex 29.1 -56.6 20.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.4 20.3
vertex 28.6 -55.4 20.6
vertex 29.1 -56.6 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 20.6
vertex 28.7 -57.9 20.9
vertex 28.7 -57.9 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.2 -56.6 20.6
vertex 29.2 -56.6 20.9
vertex 28.7 -57.9 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 20.6
vertex 27.4 -58.4 20.9
vertex 27.4 -58.4 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 20.6
vertex 28.7 -57.9 20.9
vertex 27.4 -58.4 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 20.6
vertex 26.1 -57.9 20.9
vertex 26.1 -57.9 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.4 20.6
vertex 27.4 -58.4 20.9
vertex 26.1 -57.9 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 20.6
vertex 25.6 -56.6 20.9
vertex 25.6 -56.6 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 20.6
vertex 26.1 -57.9 20.9
vertex 25.6 -56.6 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 20.6
vertex 26.1 -55.3 20.9
vertex 26.1 -55.3 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.6 -56.6 20.6
vertex 25.6 -56.6 20.9
vertex 26.1 -55.3 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 20.6
vertex 27.4 -54.8 20.9
vertex 27.4 -54.8 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 20.6
vertex 26.1 -55.3 20.9
vertex 27.4 -54.8 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 20.6
vertex 28.7 -55.3 20.9
vertex 28.7 -55.3 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.8 20.6
vertex 27.4 -54.8 20.9
vertex 28.7 -55.3 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 20.6
vertex 29.2 -56.6 20.9
vertex 29.2 -56.6 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 20.6
vertex 28.7 -55.3 20.9
vertex 29.2 -56.6 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 -56.6 20.9
vertex 28.7 -57.9 21.2
vertex 28.7 -57.9 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.3 -56.6 20.9
vertex 29.3 -56.6 21.2
vertex 28.7 -57.9 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 20.9
vertex 27.4 -58.5 21.2
vertex 27.4 -58.5 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.7 -57.9 20.9
vertex 28.7 -57.9 21.2
vertex 27.4 -58.5 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.5 20.9
vertex 26.1 -57.9 21.2
vertex 26.1 -57.9 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.5 20.9
vertex 27.4 -58.5 21.2
vertex 26.1 -57.9 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 20.9
vertex 25.5 -56.6 21.2
vertex 25.5 -56.6 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.1 -57.9 20.9
vertex 26.1 -57.9 21.2
vertex 25.5 -56.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 -56.6 20.9
vertex 26.1 -55.3 21.2
vertex 26.1 -55.3 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 -56.6 20.9
vertex 25.5 -56.6 21.2
vertex 26.1 -55.3 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 20.9
vertex 27.4 -54.7 21.2
vertex 27.4 -54.7 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.1 -55.3 20.9
vertex 26.1 -55.3 21.2
vertex 27.4 -54.7 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.7 20.9
vertex 28.7 -55.3 21.2
vertex 28.7 -55.3 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.7 20.9
vertex 27.4 -54.7 21.2
vertex 28.7 -55.3 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 20.9
vertex 29.3 -56.6 21.2
vertex 29.3 -56.6 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.7 -55.3 20.9
vertex 28.7 -55.3 21.2
vertex 29.3 -56.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.4 -56.6 21.2
vertex 28.8 -58 21.7
vertex 28.8 -58 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.4 -56.6 21.2
vertex 29.4 -56.6 21.7
vertex 28.8 -58 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.8 -58 21.2
vertex 27.4 -58.5 21.7
vertex 27.4 -58.5 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.8 -58 21.2
vertex 28.8 -58 21.7
vertex 27.4 -58.5 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.5 21.2
vertex 26 -58 21.7
vertex 26 -58 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.5 21.2
vertex 27.4 -58.5 21.7
vertex 26 -58 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26 -58 21.2
vertex 25.5 -56.6 21.7
vertex 25.5 -56.6 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26 -58 21.2
vertex 26 -58 21.7
vertex 25.5 -56.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 -56.6 21.2
vertex 26 -55.2 21.7
vertex 26 -55.2 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.5 -56.6 21.2
vertex 25.5 -56.6 21.7
vertex 26 -55.2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26 -55.2 21.2
vertex 27.4 -54.6 21.7
vertex 27.4 -54.6 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26 -55.2 21.2
vertex 26 -55.2 21.7
vertex 27.4 -54.6 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.6 21.2
vertex 28.8 -55.2 21.7
vertex 28.8 -55.2 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.6 21.2
vertex 27.4 -54.6 21.7
vertex 28.8 -55.2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.8 -55.2 21.2
vertex 29.4 -56.6 21.7
vertex 29.4 -56.6 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.8 -55.2 21.2
vertex 28.8 -55.2 21.7
vertex 29.4 -56.6 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 -57.2 21.7
vertex 28.6 -57.3 23.2
vertex 28.6 -57.3 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 -57.2 21.7
vertex 28.6 -57.2 23.2
vertex 28.6 -57.3 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.3 21.7
vertex 28.5 -57.4 23.2
vertex 28.5 -57.4 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.3 21.7
vertex 28.6 -57.3 23.2
vertex 28.5 -57.4 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 -57.4 21.7
vertex 28.4 -57.3 23.2
vertex 28.4 -57.3 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 -57.4 21.7
vertex 28.5 -57.4 23.2
vertex 28.4 -57.3 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 -57.3 21.7
vertex 28.4 -57.2 23.2
vertex 28.4 -57.2 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 -57.3 21.7
vertex 28.4 -57.3 23.2
vertex 28.4 -57.2 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 -57.2 21.7
vertex 28.4 -57.2 23.2
vertex 28.4 -57.2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 -57.2 21.7
vertex 28.4 -57.2 23.2
vertex 28.4 -57.2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 -57.2 21.7
vertex 28.5 -57.1 23.2
vertex 28.5 -57.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 -57.2 21.7
vertex 28.4 -57.2 23.2
vertex 28.5 -57.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 -57.1 21.7
vertex 28.6 -57.2 23.2
vertex 28.6 -57.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 -57.1 21.7
vertex 28.5 -57.1 23.2
vertex 28.6 -57.2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -57.2 21.7
vertex 28.6 -57.2 23.2
vertex 28.6 -57.2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -57.2 21.7
vertex 28.6 -57.2 23.2
vertex 28.6 -57.2 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 -57.9 21.7
vertex 27.5 -58 23.2
vertex 27.5 -58 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 -57.9 21.7
vertex 27.5 -57.9 23.2
vertex 27.5 -58 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 -58 21.7
vertex 27.4 -58 23.2
vertex 27.4 -58 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 -58 21.7
vertex 27.5 -58 23.2
vertex 27.4 -58 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58 21.7
vertex 27.3 -58 23.2
vertex 27.3 -58 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58 21.7
vertex 27.4 -58 23.2
vertex 27.3 -58 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 -58 21.7
vertex 27.3 -57.9 23.2
vertex 27.3 -57.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 -58 21.7
vertex 27.3 -58 23.2
vertex 27.3 -57.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 -57.9 21.7
vertex 27.3 -57.8 23.2
vertex 27.3 -57.8 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 -57.9 21.7
vertex 27.3 -57.9 23.2
vertex 27.3 -57.8 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 -57.8 21.7
vertex 27.4 -57.8 23.2
vertex 27.4 -57.8 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 -57.8 21.7
vertex 27.3 -57.8 23.2
vertex 27.4 -57.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -57.8 21.7
vertex 27.5 -57.8 23.2
vertex 27.5 -57.8 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -57.8 21.7
vertex 27.4 -57.8 23.2
vertex 27.5 -57.8 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 -57.8 21.7
vertex 27.5 -57.9 23.2
vertex 27.5 -57.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 -57.8 21.7
vertex 27.5 -57.8 23.2
vertex 27.5 -57.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 -57.2 21.7
vertex 26.4 -57.3 23.2
vertex 26.4 -57.3 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 -57.2 21.7
vertex 26.4 -57.2 23.2
vertex 26.4 -57.3 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 -57.3 21.7
vertex 26.3 -57.4 23.2
vertex 26.3 -57.4 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 -57.3 21.7
vertex 26.4 -57.3 23.2
vertex 26.3 -57.4 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 -57.4 21.7
vertex 26.2 -57.3 23.2
vertex 26.2 -57.3 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 -57.4 21.7
vertex 26.3 -57.4 23.2
vertex 26.2 -57.3 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.3 21.7
vertex 26.2 -57.2 23.2
vertex 26.2 -57.2 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.3 21.7
vertex 26.2 -57.3 23.2
vertex 26.2 -57.2 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -57.2 21.7
vertex 26.2 -57.2 23.2
vertex 26.2 -57.2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -57.2 21.7
vertex 26.2 -57.2 23.2
vertex 26.2 -57.2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -57.2 21.7
vertex 26.3 -57.1 23.2
vertex 26.3 -57.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -57.2 21.7
vertex 26.2 -57.2 23.2
vertex 26.3 -57.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 -57.1 21.7
vertex 26.4 -57.2 23.2
vertex 26.4 -57.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 -57.1 21.7
vertex 26.3 -57.1 23.2
vertex 26.4 -57.2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 -57.2 21.7
vertex 26.4 -57.2 23.2
vertex 26.4 -57.2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 -57.2 21.7
vertex 26.4 -57.2 23.2
vertex 26.4 -57.2 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 -55.9 21.7
vertex 26.4 -56 23.2
vertex 26.4 -56 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 26.4 -55.9 21.7
vertex 26.4 -55.9 23.2
vertex 26.4 -56 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 -56 21.7
vertex 26.3 -56.1 23.2
vertex 26.3 -56.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 26.4 -56 21.7
vertex 26.4 -56 23.2
vertex 26.3 -56.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 -56.1 21.7
vertex 26.2 -56 23.2
vertex 26.2 -56 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 26.3 -56.1 21.7
vertex 26.3 -56.1 23.2
vertex 26.2 -56 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -56 21.7
vertex 26.2 -55.9 23.2
vertex 26.2 -55.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -56 21.7
vertex 26.2 -56 23.2
vertex 26.2 -55.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -55.9 21.7
vertex 26.2 -55.9 23.2
vertex 26.2 -55.9 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -55.9 21.7
vertex 26.2 -55.9 23.2
vertex 26.2 -55.9 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.9 21.7
vertex 26.3 -55.8 23.2
vertex 26.3 -55.8 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.9 21.7
vertex 26.2 -55.9 23.2
vertex 26.3 -55.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 -55.8 21.7
vertex 26.4 -55.9 23.2
vertex 26.4 -55.9 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 26.3 -55.8 21.7
vertex 26.3 -55.8 23.2
vertex 26.4 -55.9 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 -55.9 21.7
vertex 26.4 -55.9 23.2
vertex 26.4 -55.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 26.4 -55.9 21.7
vertex 26.4 -55.9 23.2
vertex 26.4 -55.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 -55.3 21.7
vertex 27.5 -55.4 23.2
vertex 27.5 -55.4 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.5 -55.3 21.7
vertex 27.5 -55.3 23.2
vertex 27.5 -55.4 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 -55.4 21.7
vertex 27.4 -55.4 23.2
vertex 27.4 -55.4 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.5 -55.4 21.7
vertex 27.5 -55.4 23.2
vertex 27.4 -55.4 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -55.4 21.7
vertex 27.3 -55.4 23.2
vertex 27.3 -55.4 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -55.4 21.7
vertex 27.4 -55.4 23.2
vertex 27.3 -55.4 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 -55.4 21.7
vertex 27.3 -55.3 23.2
vertex 27.3 -55.3 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.3 -55.4 21.7
vertex 27.3 -55.4 23.2
vertex 27.3 -55.3 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 -55.3 21.7
vertex 27.3 -55.2 23.2
vertex 27.3 -55.2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.3 -55.3 21.7
vertex 27.3 -55.3 23.2
vertex 27.3 -55.2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 -55.2 21.7
vertex 27.4 -55.2 23.2
vertex 27.4 -55.2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.3 -55.2 21.7
vertex 27.3 -55.2 23.2
vertex 27.4 -55.2 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55.2 21.7
vertex 27.5 -55.2 23.2
vertex 27.5 -55.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55.2 21.7
vertex 27.4 -55.2 23.2
vertex 27.5 -55.2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 -55.2 21.7
vertex 27.5 -55.3 23.2
vertex 27.5 -55.3 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.5 -55.2 21.7
vertex 27.5 -55.2 23.2
vertex 27.5 -55.3 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 -55.9 21.7
vertex 28.6 -56 23.2
vertex 28.6 -56 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 -55.9 21.7
vertex 28.6 -55.9 23.2
vertex 28.6 -56 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -56 21.7
vertex 28.5 -56.1 23.2
vertex 28.5 -56.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -56 21.7
vertex 28.6 -56 23.2
vertex 28.5 -56.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 -56.1 21.7
vertex 28.4 -56 23.2
vertex 28.4 -56 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 28.5 -56.1 21.7
vertex 28.5 -56.1 23.2
vertex 28.4 -56 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 -56 21.7
vertex 28.4 -55.9 23.2
vertex 28.4 -55.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 28.4 -56 21.7
vertex 28.4 -56 23.2
vertex 28.4 -55.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 -55.9 21.7
vertex 28.4 -55.9 23.2
vertex 28.4 -55.9 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 28.4 -55.9 21.7
vertex 28.4 -55.9 23.2
vertex 28.4 -55.9 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 -55.9 21.7
vertex 28.5 -55.8 23.2
vertex 28.5 -55.8 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 28.4 -55.9 21.7
vertex 28.4 -55.9 23.2
vertex 28.5 -55.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 -55.8 21.7
vertex 28.6 -55.9 23.2
vertex 28.6 -55.9 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 28.5 -55.8 21.7
vertex 28.5 -55.8 23.2
vertex 28.6 -55.9 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.9 21.7
vertex 28.6 -55.9 23.2
vertex 28.6 -55.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.9 21.7
vertex 28.6 -55.9 23.2
vertex 28.6 -55.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 -56.6 23.2
vertex 28.6 -57.8 23.5
vertex 28.6 -57.8 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 -56.6 23.2
vertex 29.1 -56.6 23.5
vertex 28.6 -57.8 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.8 23.2
vertex 27.4 -58.3 23.5
vertex 27.4 -58.3 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.8 23.2
vertex 28.6 -57.8 23.5
vertex 27.4 -58.3 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.3 23.2
vertex 26.2 -57.8 23.5
vertex 26.2 -57.8 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.3 23.2
vertex 27.4 -58.3 23.5
vertex 26.2 -57.8 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.8 23.2
vertex 25.7 -56.6 23.5
vertex 25.7 -56.6 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.8 23.2
vertex 26.2 -57.8 23.5
vertex 25.7 -56.6 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 -56.6 23.2
vertex 26.2 -55.4 23.5
vertex 26.2 -55.4 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.7 -56.6 23.2
vertex 25.7 -56.6 23.5
vertex 26.2 -55.4 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.4 23.2
vertex 27.4 -54.9 23.5
vertex 27.4 -54.9 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.4 23.2
vertex 26.2 -55.4 23.5
vertex 27.4 -54.9 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.9 23.2
vertex 28.6 -55.4 23.5
vertex 28.6 -55.4 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.9 23.2
vertex 27.4 -54.9 23.5
vertex 28.6 -55.4 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.4 23.2
vertex 29.1 -56.6 23.5
vertex 29.1 -56.6 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.4 23.2
vertex 28.6 -55.4 23.5
vertex 29.1 -56.6 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 -56.6 23.5
vertex 28.6 -57.8 23.8
vertex 28.6 -57.8 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 29.1 -56.6 23.5
vertex 29.1 -56.6 23.8
vertex 28.6 -57.8 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.8 23.5
vertex 27.4 -58.2 23.8
vertex 27.4 -58.2 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.6 -57.8 23.5
vertex 28.6 -57.8 23.8
vertex 27.4 -58.2 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.2 23.5
vertex 26.2 -57.8 23.8
vertex 26.2 -57.8 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -58.2 23.5
vertex 27.4 -58.2 23.8
vertex 26.2 -57.8 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.8 23.5
vertex 25.8 -56.6 23.8
vertex 25.8 -56.6 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.2 -57.8 23.5
vertex 26.2 -57.8 23.8
vertex 25.8 -56.6 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 -56.6 23.5
vertex 26.2 -55.4 23.8
vertex 26.2 -55.4 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 25.8 -56.6 23.5
vertex 25.8 -56.6 23.8
vertex 26.2 -55.4 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.4 23.5
vertex 27.4 -54.9 23.8
vertex 27.4 -54.9 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.2 -55.4 23.5
vertex 26.2 -55.4 23.8
vertex 27.4 -54.9 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.9 23.5
vertex 28.6 -55.4 23.8
vertex 28.6 -55.4 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -54.9 23.5
vertex 27.4 -54.9 23.8
vertex 28.6 -55.4 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.4 23.5
vertex 29.1 -56.6 23.8
vertex 29.1 -56.6 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.6 -55.4 23.5
vertex 28.6 -55.4 23.8
vertex 29.1 -56.6 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 -56.6 23.8
vertex 28.3 -57.5 24.2
vertex 28.3 -57.5 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.6 -56.6 23.8
vertex 28.6 -56.6 24.2
vertex 28.3 -57.5 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.3 -57.5 23.8
vertex 27.4 -57.8 24.2
vertex 27.4 -57.8 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28.3 -57.5 23.8
vertex 28.3 -57.5 24.2
vertex 27.4 -57.8 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -57.8 23.8
vertex 26.5 -57.5 24.2
vertex 26.5 -57.5 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -57.8 23.8
vertex 27.4 -57.8 24.2
vertex 26.5 -57.5 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.5 -57.5 23.8
vertex 26.2 -56.6 24.2
vertex 26.2 -56.6 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.5 -57.5 23.8
vertex 26.5 -57.5 24.2
vertex 26.2 -56.6 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -56.6 23.8
vertex 26.5 -55.7 24.2
vertex 26.5 -55.7 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.2 -56.6 23.8
vertex 26.2 -56.6 24.2
vertex 26.5 -55.7 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.5 -55.7 23.8
vertex 27.4 -55.4 24.2
vertex 27.4 -55.4 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.5 -55.7 23.8
vertex 26.5 -55.7 24.2
vertex 27.4 -55.4 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55.4 23.8
vertex 28.3 -55.7 24.2
vertex 28.3 -55.7 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55.4 23.8
vertex 27.4 -55.4 24.2
vertex 28.3 -55.7 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.3 -55.7 23.8
vertex 28.6 -56.6 24.2
vertex 28.6 -56.6 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28.3 -55.7 23.8
vertex 28.3 -55.7 24.2
vertex 28.6 -56.6 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.3 -56.6 24.2
vertex 28 -57.2 24.6
vertex 28 -57.2 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 28.3 -56.6 24.2
vertex 28.3 -56.6 24.6
vertex 28 -57.2 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28 -57.2 24.2
vertex 27.4 -57.5 24.6
vertex 27.4 -57.5 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 28 -57.2 24.2
vertex 28 -57.2 24.6
vertex 27.4 -57.5 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -57.5 24.2
vertex 26.8 -57.2 24.6
vertex 26.8 -57.2 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -57.5 24.2
vertex 27.4 -57.5 24.6
vertex 26.8 -57.2 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.8 -57.2 24.2
vertex 26.5 -56.6 24.6
vertex 26.5 -56.6 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 26.8 -57.2 24.2
vertex 26.8 -57.2 24.6
vertex 26.5 -56.6 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.5 -56.6 24.2
vertex 26.8 -56 24.6
vertex 26.8 -56 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.5 -56.6 24.2
vertex 26.5 -56.6 24.6
vertex 26.8 -56 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.8 -56 24.2
vertex 27.4 -55.7 24.6
vertex 27.4 -55.7 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 26.8 -56 24.2
vertex 26.8 -56 24.6
vertex 27.4 -55.7 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55.7 24.2
vertex 28 -56 24.6
vertex 28 -56 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -55.7 24.2
vertex 27.4 -55.7 24.6
vertex 28 -56 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28 -56 24.2
vertex 28.3 -56.6 24.6
vertex 28.3 -56.6 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 28 -56 24.2
vertex 28 -56 24.6
vertex 28.3 -56.6 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.9 -56.6 24.6
vertex 27.7 -56.9 24.9
vertex 27.7 -56.9 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.9 -56.6 24.6
vertex 27.9 -56.6 24.9
vertex 27.7 -56.9 24.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.7 -56.9 24.6
vertex 27.4 -57.1 24.9
vertex 27.4 -57.1 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.7 -56.9 24.6
vertex 27.7 -56.9 24.9
vertex 27.4 -57.1 24.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -57.1 24.6
vertex 27.1 -56.9 24.9
vertex 27.1 -56.9 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -57.1 24.6
vertex 27.4 -57.1 24.9
vertex 27.1 -56.9 24.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.1 -56.9 24.6
vertex 26.9 -56.6 24.9
vertex 26.9 -56.6 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.1 -56.9 24.6
vertex 27.1 -56.9 24.9
vertex 26.9 -56.6 24.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.9 -56.6 24.6
vertex 27.1 -56.3 24.9
vertex 27.1 -56.3 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 26.9 -56.6 24.6
vertex 26.9 -56.6 24.9
vertex 27.1 -56.3 24.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.1 -56.3 24.6
vertex 27.4 -56.1 24.9
vertex 27.4 -56.1 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.1 -56.3 24.6
vertex 27.1 -56.3 24.9
vertex 27.4 -56.1 24.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -56.1 24.6
vertex 27.7 -56.3 24.9
vertex 27.7 -56.3 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -56.1 24.6
vertex 27.4 -56.1 24.9
vertex 27.7 -56.3 24.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.7 -56.3 24.6
vertex 27.9 -56.6 24.9
vertex 27.9 -56.6 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.7 -56.3 24.6
vertex 27.7 -56.3 24.9
vertex 27.9 -56.6 24.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.6 -56.6 25
vertex 27.6 -56.8 25.5
vertex 27.6 -56.8 25
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 27.6 -56.6 25
vertex 27.6 -56.6 25.5
vertex 27.6 -56.8 25.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.6 -56.8 25
vertex 27.4 -56.8 25.5
vertex 27.4 -56.8 25
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 27.6 -56.8 25
vertex 27.6 -56.8 25.5
vertex 27.4 -56.8 25.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -56.8 25
vertex 27.2 -56.8 25.5
vertex 27.2 -56.8 25
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 27.4 -56.8 25
vertex 27.4 -56.8 25.5
vertex 27.2 -56.8 25.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.2 -56.8 25
vertex 27.2 -56.6 25.5
vertex 27.2 -56.6 25
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 27.2 -56.8 25
vertex 27.2 -56.8 25.5
vertex 27.2 -56.6 25.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.2 -56.6 25
vertex 27.2 -56.4 25.5
vertex 27.2 -56.4 25
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 27.2 -56.6 25
vertex 27.2 -56.6 25.5
vertex 27.2 -56.4 25.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.2 -56.4 25
vertex 27.4 -56.4 25.5
vertex 27.4 -56.4 25
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 27.2 -56.4 25
vertex 27.2 -56.4 25.5
vertex 27.4 -56.4 25.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -56.4 25
vertex 27.6 -56.4 25.5
vertex 27.6 -56.4 25
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 27.4 -56.4 25
vertex 27.4 -56.4 25.5
vertex 27.6 -56.4 25.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.6 -56.4 25
vertex 27.6 -56.6 25.5
vertex 27.6 -56.6 25
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 27.6 -56.4 25
vertex 27.6 -56.4 25.5
vertex 27.6 -56.6 25.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 -56.6 -0.3
vertex 69.9 -57.9 2
vertex 69.9 -57.9 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 -56.6 -0.3
vertex 70.5 -56.6 2
vertex 69.9 -57.9 2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 -0.3
vertex 68.6 -58.5 2
vertex 68.6 -58.5 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 -0.3
vertex 69.9 -57.9 2
vertex 68.6 -58.5 2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.5 -0.3
vertex 67.3 -57.9 2
vertex 67.3 -57.9 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.5 -0.3
vertex 68.6 -58.5 2
vertex 67.3 -57.9 2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 -0.3
vertex 66.7 -56.6 2
vertex 66.7 -56.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 -0.3
vertex 67.3 -57.9 2
vertex 66.7 -56.6 2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 -56.6 -0.3
vertex 67.3 -55.3 2
vertex 67.3 -55.3 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 -56.6 -0.3
vertex 66.7 -56.6 2
vertex 67.3 -55.3 2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 -0.3
vertex 68.6 -54.7 2
vertex 68.6 -54.7 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 -0.3
vertex 67.3 -55.3 2
vertex 68.6 -54.7 2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.7 -0.3
vertex 69.9 -55.3 2
vertex 69.9 -55.3 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.7 -0.3
vertex 68.6 -54.7 2
vertex 69.9 -55.3 2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 -0.3
vertex 70.5 -56.6 2
vertex 70.5 -56.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 -0.3
vertex 69.9 -55.3 2
vertex 70.5 -56.6 2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.2 -56.6 -0.3
vertex 69.7 -57.7 21.2
vertex 69.7 -57.7 -0.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.2 -56.6 -0.3
vertex 70.2 -56.6 21.2
vertex 69.7 -57.7 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.7 -57.7 -0.3
vertex 68.6 -58.2 21.2
vertex 68.6 -58.2 -0.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.7 -57.7 -0.3
vertex 69.7 -57.7 21.2
vertex 68.6 -58.2 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.2 -0.3
vertex 67.5 -57.7 21.2
vertex 67.5 -57.7 -0.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.2 -0.3
vertex 68.6 -58.2 21.2
vertex 67.5 -57.7 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.5 -57.7 -0.3
vertex 67 -56.6 21.2
vertex 67 -56.6 -0.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.5 -57.7 -0.3
vertex 67.5 -57.7 21.2
vertex 67 -56.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67 -56.6 -0.3
vertex 67.5 -55.5 21.2
vertex 67.5 -55.5 -0.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67 -56.6 -0.3
vertex 67 -56.6 21.2
vertex 67.5 -55.5 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.5 -55.5 -0.3
vertex 68.6 -55 21.2
vertex 68.6 -55 -0.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.5 -55.5 -0.3
vertex 67.5 -55.5 21.2
vertex 68.6 -55 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55 -0.3
vertex 69.7 -55.5 21.2
vertex 69.7 -55.5 -0.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55 -0.3
vertex 68.6 -55 21.2
vertex 69.7 -55.5 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.7 -55.5 -0.3
vertex 70.2 -56.6 21.2
vertex 70.2 -56.6 -0.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.7 -55.5 -0.3
vertex 69.7 -55.5 21.2
vertex 70.2 -56.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 1.9
vertex 69.9 -57.9 2.2
vertex 69.9 -57.9 1.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 1.9
vertex 70.4 -56.6 2.2
vertex 69.9 -57.9 2.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 1.9
vertex 68.6 -58.4 2.2
vertex 68.6 -58.4 1.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 1.9
vertex 69.9 -57.9 2.2
vertex 68.6 -58.4 2.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 1.9
vertex 67.3 -57.9 2.2
vertex 67.3 -57.9 1.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 1.9
vertex 68.6 -58.4 2.2
vertex 67.3 -57.9 2.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 1.9
vertex 66.8 -56.6 2.2
vertex 66.8 -56.6 1.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 1.9
vertex 67.3 -57.9 2.2
vertex 66.8 -56.6 2.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 1.9
vertex 67.3 -55.3 2.2
vertex 67.3 -55.3 1.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 1.9
vertex 66.8 -56.6 2.2
vertex 67.3 -55.3 2.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 1.9
vertex 68.6 -54.8 2.2
vertex 68.6 -54.8 1.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 1.9
vertex 67.3 -55.3 2.2
vertex 68.6 -54.8 2.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 1.9
vertex 69.9 -55.3 2.2
vertex 69.9 -55.3 1.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 1.9
vertex 68.6 -54.8 2.2
vertex 69.9 -55.3 2.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 1.9
vertex 70.4 -56.6 2.2
vertex 70.4 -56.6 1.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 1.9
vertex 69.9 -55.3 2.2
vertex 70.4 -56.6 2.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 10.9
vertex 69.9 -57.9 11.2
vertex 69.9 -57.9 10.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 10.9
vertex 70.4 -56.6 11.2
vertex 69.9 -57.9 11.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 10.9
vertex 68.6 -58.4 11.2
vertex 68.6 -58.4 10.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 10.9
vertex 69.9 -57.9 11.2
vertex 68.6 -58.4 11.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 10.9
vertex 67.3 -57.9 11.2
vertex 67.3 -57.9 10.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 10.9
vertex 68.6 -58.4 11.2
vertex 67.3 -57.9 11.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 10.9
vertex 66.8 -56.6 11.2
vertex 66.8 -56.6 10.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 10.9
vertex 67.3 -57.9 11.2
vertex 66.8 -56.6 11.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 10.9
vertex 67.3 -55.3 11.2
vertex 67.3 -55.3 10.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 10.9
vertex 66.8 -56.6 11.2
vertex 67.3 -55.3 11.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 10.9
vertex 68.6 -54.8 11.2
vertex 68.6 -54.8 10.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 10.9
vertex 67.3 -55.3 11.2
vertex 68.6 -54.8 11.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 10.9
vertex 69.9 -55.3 11.2
vertex 69.9 -55.3 10.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 10.9
vertex 68.6 -54.8 11.2
vertex 69.9 -55.3 11.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 10.9
vertex 70.4 -56.6 11.2
vertex 70.4 -56.6 10.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 10.9
vertex 69.9 -55.3 11.2
vertex 70.4 -56.6 11.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 18.9
vertex 69.9 -57.9 19.2
vertex 69.9 -57.9 18.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 18.9
vertex 70.4 -56.6 19.2
vertex 69.9 -57.9 19.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 18.9
vertex 68.6 -58.4 19.2
vertex 68.6 -58.4 18.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 18.9
vertex 69.9 -57.9 19.2
vertex 68.6 -58.4 19.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 18.9
vertex 67.3 -57.9 19.2
vertex 67.3 -57.9 18.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 18.9
vertex 68.6 -58.4 19.2
vertex 67.3 -57.9 19.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 18.9
vertex 66.8 -56.6 19.2
vertex 66.8 -56.6 18.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 18.9
vertex 67.3 -57.9 19.2
vertex 66.8 -56.6 19.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 18.9
vertex 67.3 -55.3 19.2
vertex 67.3 -55.3 18.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 18.9
vertex 66.8 -56.6 19.2
vertex 67.3 -55.3 19.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 18.9
vertex 68.6 -54.8 19.2
vertex 68.6 -54.8 18.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 18.9
vertex 67.3 -55.3 19.2
vertex 68.6 -54.8 19.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 18.9
vertex 69.9 -55.3 19.2
vertex 69.9 -55.3 18.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 18.9
vertex 68.6 -54.8 19.2
vertex 69.9 -55.3 19.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 18.9
vertex 70.4 -56.6 19.2
vertex 70.4 -56.6 18.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 18.9
vertex 69.9 -55.3 19.2
vertex 70.4 -56.6 19.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 -56.6 20.3
vertex 69.8 -57.8 20.6
vertex 69.8 -57.8 20.3
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 -56.6 20.3
vertex 70.3 -56.6 20.6
vertex 69.8 -57.8 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.8 20.3
vertex 68.6 -58.3 20.6
vertex 68.6 -58.3 20.3
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.8 20.3
vertex 69.8 -57.8 20.6
vertex 68.6 -58.3 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.3 20.3
vertex 67.4 -57.8 20.6
vertex 67.4 -57.8 20.3
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.3 20.3
vertex 68.6 -58.3 20.6
vertex 67.4 -57.8 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.8 20.3
vertex 66.9 -56.6 20.6
vertex 66.9 -56.6 20.3
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.8 20.3
vertex 67.4 -57.8 20.6
vertex 66.9 -56.6 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 -56.6 20.3
vertex 67.4 -55.4 20.6
vertex 67.4 -55.4 20.3
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 -56.6 20.3
vertex 66.9 -56.6 20.6
vertex 67.4 -55.4 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.4 20.3
vertex 68.6 -54.9 20.6
vertex 68.6 -54.9 20.3
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.4 20.3
vertex 67.4 -55.4 20.6
vertex 68.6 -54.9 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.9 20.3
vertex 69.8 -55.4 20.6
vertex 69.8 -55.4 20.3
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.9 20.3
vertex 68.6 -54.9 20.6
vertex 69.8 -55.4 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.4 20.3
vertex 70.3 -56.6 20.6
vertex 70.3 -56.6 20.3
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.4 20.3
vertex 69.8 -55.4 20.6
vertex 70.3 -56.6 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 20.6
vertex 69.9 -57.9 20.9
vertex 69.9 -57.9 20.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.4 -56.6 20.6
vertex 70.4 -56.6 20.9
vertex 69.9 -57.9 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 20.6
vertex 68.6 -58.4 20.9
vertex 68.6 -58.4 20.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 20.6
vertex 69.9 -57.9 20.9
vertex 68.6 -58.4 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 20.6
vertex 67.3 -57.9 20.9
vertex 67.3 -57.9 20.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.4 20.6
vertex 68.6 -58.4 20.9
vertex 67.3 -57.9 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 20.6
vertex 66.8 -56.6 20.9
vertex 66.8 -56.6 20.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 20.6
vertex 67.3 -57.9 20.9
vertex 66.8 -56.6 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 20.6
vertex 67.3 -55.3 20.9
vertex 67.3 -55.3 20.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.8 -56.6 20.6
vertex 66.8 -56.6 20.9
vertex 67.3 -55.3 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 20.6
vertex 68.6 -54.8 20.9
vertex 68.6 -54.8 20.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 20.6
vertex 67.3 -55.3 20.9
vertex 68.6 -54.8 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 20.6
vertex 69.9 -55.3 20.9
vertex 69.9 -55.3 20.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.8 20.6
vertex 68.6 -54.8 20.9
vertex 69.9 -55.3 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 20.6
vertex 70.4 -56.6 20.9
vertex 70.4 -56.6 20.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 20.6
vertex 69.9 -55.3 20.9
vertex 70.4 -56.6 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 -56.6 20.9
vertex 69.9 -57.9 21.2
vertex 69.9 -57.9 20.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.5 -56.6 20.9
vertex 70.5 -56.6 21.2
vertex 69.9 -57.9 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 20.9
vertex 68.6 -58.5 21.2
vertex 68.6 -58.5 20.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.9 -57.9 20.9
vertex 69.9 -57.9 21.2
vertex 68.6 -58.5 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.5 20.9
vertex 67.3 -57.9 21.2
vertex 67.3 -57.9 20.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.5 20.9
vertex 68.6 -58.5 21.2
vertex 67.3 -57.9 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 20.9
vertex 66.7 -56.6 21.2
vertex 66.7 -56.6 20.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.3 -57.9 20.9
vertex 67.3 -57.9 21.2
vertex 66.7 -56.6 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 -56.6 20.9
vertex 67.3 -55.3 21.2
vertex 67.3 -55.3 20.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.7 -56.6 20.9
vertex 66.7 -56.6 21.2
vertex 67.3 -55.3 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 20.9
vertex 68.6 -54.7 21.2
vertex 68.6 -54.7 20.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.3 -55.3 20.9
vertex 67.3 -55.3 21.2
vertex 68.6 -54.7 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.7 20.9
vertex 69.9 -55.3 21.2
vertex 69.9 -55.3 20.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.7 20.9
vertex 68.6 -54.7 21.2
vertex 69.9 -55.3 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 20.9
vertex 70.5 -56.6 21.2
vertex 70.5 -56.6 20.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.9 -55.3 20.9
vertex 69.9 -55.3 21.2
vertex 70.5 -56.6 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.6 -56.6 21.2
vertex 70 -58 21.7
vertex 70 -58 21.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.6 -56.6 21.2
vertex 70.6 -56.6 21.7
vertex 70 -58 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 70 -58 21.2
vertex 68.6 -58.5 21.7
vertex 68.6 -58.5 21.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 70 -58 21.2
vertex 70 -58 21.7
vertex 68.6 -58.5 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.5 21.2
vertex 67.2 -58 21.7
vertex 67.2 -58 21.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.5 21.2
vertex 68.6 -58.5 21.7
vertex 67.2 -58 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.2 -58 21.2
vertex 66.6 -56.6 21.7
vertex 66.6 -56.6 21.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.2 -58 21.2
vertex 67.2 -58 21.7
vertex 66.6 -56.6 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.6 -56.6 21.2
vertex 67.2 -55.2 21.7
vertex 67.2 -55.2 21.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.6 -56.6 21.2
vertex 66.6 -56.6 21.7
vertex 67.2 -55.2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.2 -55.2 21.2
vertex 68.6 -54.6 21.7
vertex 68.6 -54.6 21.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.2 -55.2 21.2
vertex 67.2 -55.2 21.7
vertex 68.6 -54.6 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.6 21.2
vertex 70 -55.2 21.7
vertex 70 -55.2 21.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.6 21.2
vertex 68.6 -54.6 21.7
vertex 70 -55.2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 70 -55.2 21.2
vertex 70.6 -56.6 21.7
vertex 70.6 -56.6 21.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 70 -55.2 21.2
vertex 70 -55.2 21.7
vertex 70.6 -56.6 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 -57.2 21.7
vertex 69.8 -57.3 23.2
vertex 69.8 -57.3 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 -57.2 21.7
vertex 69.8 -57.2 23.2
vertex 69.8 -57.3 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.3 21.7
vertex 69.7 -57.4 23.2
vertex 69.7 -57.4 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.3 21.7
vertex 69.8 -57.3 23.2
vertex 69.7 -57.4 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 -57.4 21.7
vertex 69.6 -57.3 23.2
vertex 69.6 -57.3 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 -57.4 21.7
vertex 69.7 -57.4 23.2
vertex 69.6 -57.3 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 -57.3 21.7
vertex 69.6 -57.2 23.2
vertex 69.6 -57.2 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 -57.3 21.7
vertex 69.6 -57.3 23.2
vertex 69.6 -57.2 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 -57.2 21.7
vertex 69.6 -57.2 23.2
vertex 69.6 -57.2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 -57.2 21.7
vertex 69.6 -57.2 23.2
vertex 69.6 -57.2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 -57.2 21.7
vertex 69.7 -57.1 23.2
vertex 69.7 -57.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 -57.2 21.7
vertex 69.6 -57.2 23.2
vertex 69.7 -57.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 -57.1 21.7
vertex 69.8 -57.2 23.2
vertex 69.8 -57.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 -57.1 21.7
vertex 69.7 -57.1 23.2
vertex 69.8 -57.2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -57.2 21.7
vertex 69.8 -57.2 23.2
vertex 69.8 -57.2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -57.2 21.7
vertex 69.8 -57.2 23.2
vertex 69.8 -57.2 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 -57.9 21.7
vertex 68.7 -58 23.2
vertex 68.7 -58 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 -57.9 21.7
vertex 68.7 -57.9 23.2
vertex 68.7 -58 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 -58 21.7
vertex 68.6 -58 23.2
vertex 68.6 -58 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 -58 21.7
vertex 68.7 -58 23.2
vertex 68.6 -58 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58 21.7
vertex 68.5 -58 23.2
vertex 68.5 -58 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58 21.7
vertex 68.6 -58 23.2
vertex 68.5 -58 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 -58 21.7
vertex 68.5 -57.9 23.2
vertex 68.5 -57.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 -58 21.7
vertex 68.5 -58 23.2
vertex 68.5 -57.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 -57.9 21.7
vertex 68.5 -57.8 23.2
vertex 68.5 -57.8 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 -57.9 21.7
vertex 68.5 -57.9 23.2
vertex 68.5 -57.8 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 -57.8 21.7
vertex 68.6 -57.8 23.2
vertex 68.6 -57.8 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 -57.8 21.7
vertex 68.5 -57.8 23.2
vertex 68.6 -57.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -57.8 21.7
vertex 68.7 -57.8 23.2
vertex 68.7 -57.8 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -57.8 21.7
vertex 68.6 -57.8 23.2
vertex 68.7 -57.8 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 -57.8 21.7
vertex 68.7 -57.9 23.2
vertex 68.7 -57.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 -57.8 21.7
vertex 68.7 -57.8 23.2
vertex 68.7 -57.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 -57.2 21.7
vertex 67.6 -57.3 23.2
vertex 67.6 -57.3 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 -57.2 21.7
vertex 67.6 -57.2 23.2
vertex 67.6 -57.3 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 -57.3 21.7
vertex 67.5 -57.4 23.2
vertex 67.5 -57.4 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 -57.3 21.7
vertex 67.6 -57.3 23.2
vertex 67.5 -57.4 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 -57.4 21.7
vertex 67.4 -57.3 23.2
vertex 67.4 -57.3 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 -57.4 21.7
vertex 67.5 -57.4 23.2
vertex 67.4 -57.3 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.3 21.7
vertex 67.4 -57.2 23.2
vertex 67.4 -57.2 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.3 21.7
vertex 67.4 -57.3 23.2
vertex 67.4 -57.2 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -57.2 21.7
vertex 67.4 -57.2 23.2
vertex 67.4 -57.2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -57.2 21.7
vertex 67.4 -57.2 23.2
vertex 67.4 -57.2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -57.2 21.7
vertex 67.5 -57.1 23.2
vertex 67.5 -57.1 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -57.2 21.7
vertex 67.4 -57.2 23.2
vertex 67.5 -57.1 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 -57.1 21.7
vertex 67.6 -57.2 23.2
vertex 67.6 -57.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 -57.1 21.7
vertex 67.5 -57.1 23.2
vertex 67.6 -57.2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 -57.2 21.7
vertex 67.6 -57.2 23.2
vertex 67.6 -57.2 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 -57.2 21.7
vertex 67.6 -57.2 23.2
vertex 67.6 -57.2 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 -55.9 21.7
vertex 67.6 -56 23.2
vertex 67.6 -56 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 67.6 -55.9 21.7
vertex 67.6 -55.9 23.2
vertex 67.6 -56 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 -56 21.7
vertex 67.5 -56.1 23.2
vertex 67.5 -56.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 67.6 -56 21.7
vertex 67.6 -56 23.2
vertex 67.5 -56.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 -56.1 21.7
vertex 67.4 -56 23.2
vertex 67.4 -56 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 67.5 -56.1 21.7
vertex 67.5 -56.1 23.2
vertex 67.4 -56 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -56 21.7
vertex 67.4 -55.9 23.2
vertex 67.4 -55.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -56 21.7
vertex 67.4 -56 23.2
vertex 67.4 -55.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -55.9 21.7
vertex 67.4 -55.9 23.2
vertex 67.4 -55.9 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -55.9 21.7
vertex 67.4 -55.9 23.2
vertex 67.4 -55.9 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.9 21.7
vertex 67.5 -55.8 23.2
vertex 67.5 -55.8 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.9 21.7
vertex 67.4 -55.9 23.2
vertex 67.5 -55.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 -55.8 21.7
vertex 67.6 -55.9 23.2
vertex 67.6 -55.9 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 67.5 -55.8 21.7
vertex 67.5 -55.8 23.2
vertex 67.6 -55.9 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 -55.9 21.7
vertex 67.6 -55.9 23.2
vertex 67.6 -55.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 67.6 -55.9 21.7
vertex 67.6 -55.9 23.2
vertex 67.6 -55.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 -55.3 21.7
vertex 68.7 -55.4 23.2
vertex 68.7 -55.4 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.7 -55.3 21.7
vertex 68.7 -55.3 23.2
vertex 68.7 -55.4 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 -55.4 21.7
vertex 68.6 -55.4 23.2
vertex 68.6 -55.4 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.7 -55.4 21.7
vertex 68.7 -55.4 23.2
vertex 68.6 -55.4 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -55.4 21.7
vertex 68.5 -55.4 23.2
vertex 68.5 -55.4 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -55.4 21.7
vertex 68.6 -55.4 23.2
vertex 68.5 -55.4 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 -55.4 21.7
vertex 68.5 -55.3 23.2
vertex 68.5 -55.3 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.5 -55.4 21.7
vertex 68.5 -55.4 23.2
vertex 68.5 -55.3 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 -55.3 21.7
vertex 68.5 -55.2 23.2
vertex 68.5 -55.2 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.5 -55.3 21.7
vertex 68.5 -55.3 23.2
vertex 68.5 -55.2 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 -55.2 21.7
vertex 68.6 -55.2 23.2
vertex 68.6 -55.2 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.5 -55.2 21.7
vertex 68.5 -55.2 23.2
vertex 68.6 -55.2 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55.2 21.7
vertex 68.7 -55.2 23.2
vertex 68.7 -55.2 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55.2 21.7
vertex 68.6 -55.2 23.2
vertex 68.7 -55.2 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 -55.2 21.7
vertex 68.7 -55.3 23.2
vertex 68.7 -55.3 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.7 -55.2 21.7
vertex 68.7 -55.2 23.2
vertex 68.7 -55.3 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 -55.9 21.7
vertex 69.8 -56 23.2
vertex 69.8 -56 21.7
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 -55.9 21.7
vertex 69.8 -55.9 23.2
vertex 69.8 -56 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -56 21.7
vertex 69.7 -56.1 23.2
vertex 69.7 -56.1 21.7
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -56 21.7
vertex 69.8 -56 23.2
vertex 69.7 -56.1 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 -56.1 21.7
vertex 69.6 -56 23.2
vertex 69.6 -56 21.7
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 69.7 -56.1 21.7
vertex 69.7 -56.1 23.2
vertex 69.6 -56 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 -56 21.7
vertex 69.6 -55.9 23.2
vertex 69.6 -55.9 21.7
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 69.6 -56 21.7
vertex 69.6 -56 23.2
vertex 69.6 -55.9 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 -55.9 21.7
vertex 69.6 -55.9 23.2
vertex 69.6 -55.9 21.7
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 69.6 -55.9 21.7
vertex 69.6 -55.9 23.2
vertex 69.6 -55.9 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 -55.9 21.7
vertex 69.7 -55.8 23.2
vertex 69.7 -55.8 21.7
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 69.6 -55.9 21.7
vertex 69.6 -55.9 23.2
vertex 69.7 -55.8 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 -55.8 21.7
vertex 69.8 -55.9 23.2
vertex 69.8 -55.9 21.7
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 69.7 -55.8 21.7
vertex 69.7 -55.8 23.2
vertex 69.8 -55.9 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.9 21.7
vertex 69.8 -55.9 23.2
vertex 69.8 -55.9 21.7
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.9 21.7
vertex 69.8 -55.9 23.2
vertex 69.8 -55.9 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 -56.6 23.2
vertex 69.8 -57.8 23.5
vertex 69.8 -57.8 23.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 -56.6 23.2
vertex 70.3 -56.6 23.5
vertex 69.8 -57.8 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.8 23.2
vertex 68.6 -58.3 23.5
vertex 68.6 -58.3 23.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.8 23.2
vertex 69.8 -57.8 23.5
vertex 68.6 -58.3 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.3 23.2
vertex 67.4 -57.8 23.5
vertex 67.4 -57.8 23.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.3 23.2
vertex 68.6 -58.3 23.5
vertex 67.4 -57.8 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.8 23.2
vertex 66.9 -56.6 23.5
vertex 66.9 -56.6 23.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.8 23.2
vertex 67.4 -57.8 23.5
vertex 66.9 -56.6 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 -56.6 23.2
vertex 67.4 -55.4 23.5
vertex 67.4 -55.4 23.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 -56.6 23.2
vertex 66.9 -56.6 23.5
vertex 67.4 -55.4 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.4 23.2
vertex 68.6 -54.9 23.5
vertex 68.6 -54.9 23.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.4 23.2
vertex 67.4 -55.4 23.5
vertex 68.6 -54.9 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.9 23.2
vertex 69.8 -55.4 23.5
vertex 69.8 -55.4 23.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.9 23.2
vertex 68.6 -54.9 23.5
vertex 69.8 -55.4 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.4 23.2
vertex 70.3 -56.6 23.5
vertex 70.3 -56.6 23.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.4 23.2
vertex 69.8 -55.4 23.5
vertex 70.3 -56.6 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 -56.6 23.5
vertex 69.8 -57.8 23.8
vertex 69.8 -57.8 23.5
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 70.3 -56.6 23.5
vertex 70.3 -56.6 23.8
vertex 69.8 -57.8 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.8 23.5
vertex 68.6 -58.2 23.8
vertex 68.6 -58.2 23.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.8 -57.8 23.5
vertex 69.8 -57.8 23.8
vertex 68.6 -58.2 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.2 23.5
vertex 67.4 -57.8 23.8
vertex 67.4 -57.8 23.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -58.2 23.5
vertex 68.6 -58.2 23.8
vertex 67.4 -57.8 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.8 23.5
vertex 66.9 -56.6 23.8
vertex 66.9 -56.6 23.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.4 -57.8 23.5
vertex 67.4 -57.8 23.8
vertex 66.9 -56.6 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 -56.6 23.5
vertex 67.4 -55.4 23.8
vertex 67.4 -55.4 23.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 66.9 -56.6 23.5
vertex 66.9 -56.6 23.8
vertex 67.4 -55.4 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.4 23.5
vertex 68.6 -54.9 23.8
vertex 68.6 -54.9 23.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.4 -55.4 23.5
vertex 67.4 -55.4 23.8
vertex 68.6 -54.9 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.9 23.5
vertex 69.8 -55.4 23.8
vertex 69.8 -55.4 23.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -54.9 23.5
vertex 68.6 -54.9 23.8
vertex 69.8 -55.4 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.4 23.5
vertex 70.3 -56.6 23.8
vertex 70.3 -56.6 23.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.8 -55.4 23.5
vertex 69.8 -55.4 23.8
vertex 70.3 -56.6 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 -56.6 23.8
vertex 69.5 -57.5 24.2
vertex 69.5 -57.5 23.8
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.8 -56.6 23.8
vertex 69.8 -56.6 24.2
vertex 69.5 -57.5 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.5 -57.5 23.8
vertex 68.6 -57.8 24.2
vertex 68.6 -57.8 23.8
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.5 -57.5 23.8
vertex 69.5 -57.5 24.2
vertex 68.6 -57.8 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -57.8 23.8
vertex 67.7 -57.5 24.2
vertex 67.7 -57.5 23.8
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -57.8 23.8
vertex 68.6 -57.8 24.2
vertex 67.7 -57.5 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.7 -57.5 23.8
vertex 67.4 -56.6 24.2
vertex 67.4 -56.6 23.8
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 67.7 -57.5 23.8
vertex 67.7 -57.5 24.2
vertex 67.4 -56.6 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -56.6 23.8
vertex 67.7 -55.7 24.2
vertex 67.7 -55.7 23.8
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.4 -56.6 23.8
vertex 67.4 -56.6 24.2
vertex 67.7 -55.7 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.7 -55.7 23.8
vertex 68.6 -55.4 24.2
vertex 68.6 -55.4 23.8
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 67.7 -55.7 23.8
vertex 67.7 -55.7 24.2
vertex 68.6 -55.4 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55.4 23.8
vertex 69.5 -55.7 24.2
vertex 69.5 -55.7 23.8
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55.4 23.8
vertex 68.6 -55.4 24.2
vertex 69.5 -55.7 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.5 -55.7 23.8
vertex 69.8 -56.6 24.2
vertex 69.8 -56.6 23.8
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.5 -55.7 23.8
vertex 69.5 -55.7 24.2
vertex 69.8 -56.6 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.5 -56.6 24.2
vertex 69.2 -57.2 24.6
vertex 69.2 -57.2 24.2
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.5 -56.6 24.2
vertex 69.5 -56.6 24.6
vertex 69.2 -57.2 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.2 -57.2 24.2
vertex 68.6 -57.5 24.6
vertex 68.6 -57.5 24.2
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 69.2 -57.2 24.2
vertex 69.2 -57.2 24.6
vertex 68.6 -57.5 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -57.5 24.2
vertex 68 -57.2 24.6
vertex 68 -57.2 24.2
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -57.5 24.2
vertex 68.6 -57.5 24.6
vertex 68 -57.2 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68 -57.2 24.2
vertex 67.7 -56.6 24.6
vertex 67.7 -56.6 24.2
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68 -57.2 24.2
vertex 68 -57.2 24.6
vertex 67.7 -56.6 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.7 -56.6 24.2
vertex 68 -56 24.6
vertex 68 -56 24.2
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 67.7 -56.6 24.2
vertex 67.7 -56.6 24.6
vertex 68 -56 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68 -56 24.2
vertex 68.6 -55.7 24.6
vertex 68.6 -55.7 24.2
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68 -56 24.2
vertex 68 -56 24.6
vertex 68.6 -55.7 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55.7 24.2
vertex 69.2 -56 24.6
vertex 69.2 -56 24.2
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -55.7 24.2
vertex 68.6 -55.7 24.6
vertex 69.2 -56 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.2 -56 24.2
vertex 69.5 -56.6 24.6
vertex 69.5 -56.6 24.2
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 69.2 -56 24.2
vertex 69.2 -56 24.6
vertex 69.5 -56.6 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.1 -56.6 24.6
vertex 68.9 -56.9 24.9
vertex 68.9 -56.9 24.6
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 69.1 -56.6 24.6
vertex 69.1 -56.6 24.9
vertex 68.9 -56.9 24.9
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.9 -56.9 24.6
vertex 68.6 -57.1 24.9
vertex 68.6 -57.1 24.6
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.9 -56.9 24.6
vertex 68.9 -56.9 24.9
vertex 68.6 -57.1 24.9
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -57.1 24.6
vertex 68.3 -56.9 24.9
vertex 68.3 -56.9 24.6
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -57.1 24.6
vertex 68.6 -57.1 24.9
vertex 68.3 -56.9 24.9
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.3 -56.9 24.6
vertex 68.1 -56.6 24.9
vertex 68.1 -56.6 24.6
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.3 -56.9 24.6
vertex 68.3 -56.9 24.9
vertex 68.1 -56.6 24.9
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.1 -56.6 24.6
vertex 68.3 -56.3 24.9
vertex 68.3 -56.3 24.6
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.1 -56.6 24.6
vertex 68.1 -56.6 24.9
vertex 68.3 -56.3 24.9
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.3 -56.3 24.6
vertex 68.6 -56.1 24.9
vertex 68.6 -56.1 24.6
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.3 -56.3 24.6
vertex 68.3 -56.3 24.9
vertex 68.6 -56.1 24.9
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -56.1 24.6
vertex 68.9 -56.3 24.9
vertex 68.9 -56.3 24.6
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -56.1 24.6
vertex 68.6 -56.1 24.9
vertex 68.9 -56.3 24.9
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.9 -56.3 24.6
vertex 69.1 -56.6 24.9
vertex 69.1 -56.6 24.6
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.9 -56.3 24.6
vertex 68.9 -56.3 24.9
vertex 69.1 -56.6 24.9
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.8 -56.6 25
vertex 68.8 -56.8 25.5
vertex 68.8 -56.8 25
endloop
endfacet
facet normal 0.9 -0.4 0
outer loop
vertex 68.8 -56.6 25
vertex 68.8 -56.6 25.5
vertex 68.8 -56.8 25.5
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.8 -56.8 25
vertex 68.6 -56.8 25.5
vertex 68.6 -56.8 25
endloop
endfacet
facet normal 0.4 -0.9 0
outer loop
vertex 68.8 -56.8 25
vertex 68.8 -56.8 25.5
vertex 68.6 -56.8 25.5
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -56.8 25
vertex 68.4 -56.8 25.5
vertex 68.4 -56.8 25
endloop
endfacet
facet normal -0.4 -0.9 0
outer loop
vertex 68.6 -56.8 25
vertex 68.6 -56.8 25.5
vertex 68.4 -56.8 25.5
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.4 -56.8 25
vertex 68.4 -56.6 25.5
vertex 68.4 -56.6 25
endloop
endfacet
facet normal -0.9 -0.4 0
outer loop
vertex 68.4 -56.8 25
vertex 68.4 -56.8 25.5
vertex 68.4 -56.6 25.5
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.4 -56.6 25
vertex 68.4 -56.4 25.5
vertex 68.4 -56.4 25
endloop
endfacet
facet normal -0.9 0.4 0
outer loop
vertex 68.4 -56.6 25
vertex 68.4 -56.6 25.5
vertex 68.4 -56.4 25.5
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.4 -56.4 25
vertex 68.6 -56.4 25.5
vertex 68.6 -56.4 25
endloop
endfacet
facet normal -0.4 0.9 0
outer loop
vertex 68.4 -56.4 25
vertex 68.4 -56.4 25.5
vertex 68.6 -56.4 25.5
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -56.4 25
vertex 68.8 -56.4 25.5
vertex 68.8 -56.4 25
endloop
endfacet
facet normal 0.4 0.9 0
outer loop
vertex 68.6 -56.4 25
vertex 68.6 -56.4 25.5
vertex 68.8 -56.4 25.5
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.8 -56.4 25
vertex 68.8 -56.6 25.5
vertex 68.8 -56.6 25
endloop
endfacet
facet normal 0.9 0.4 0
outer loop
vertex 68.8 -56.4 25
vertex 68.8 -56.4 25.5
vertex 68.8 -56.6 25.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 -55.7 8
vertex 55.6 -69.3 8
vertex 55.6 -55.7 8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 -55.7 8
vertex 40.4 -69.3 8
vertex 55.6 -69.3 8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 -55.7 7
vertex 40.4 -69.3 8
vertex 40.4 -55.7 8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 -55.7 7
vertex 40.4 -69.3 7
vertex 40.4 -69.3 8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 55.6 -55.7 7
vertex 55.6 -69.3 8
vertex 55.6 -69.3 7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 55.6 -55.7 7
vertex 55.6 -55.7 8
vertex 55.6 -69.3 8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 40.4 -55.7 7
vertex 55.6 -55.7 8
vertex 55.6 -55.7 7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 40.4 -55.7 7
vertex 40.4 -55.7 8
vertex 55.6 -55.7 8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 -69.3 7
vertex 55.6 -69.3 8
vertex 40.4 -69.3 8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 -69.3 7
vertex 55.6 -69.3 7
vertex 55.6 -69.3 8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41.4 -56.7 9.2
vertex 54.6 -68.3 9.2
vertex 54.6 -56.7 9.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 41.4 -56.7 9.2
vertex 41.4 -68.3 9.2
vertex 54.6 -68.3 9.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 41.4 -56.7 8
vertex 41.4 -68.3 9.2
vertex 41.4 -56.7 9.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 41.4 -56.7 8
vertex 41.4 -68.3 8
vertex 41.4 -68.3 9.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54.6 -56.7 8
vertex 54.6 -68.3 9.2
vertex 54.6 -68.3 8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54.6 -56.7 8
vertex 54.6 -56.7 9.2
vertex 54.6 -68.3 9.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 41.4 -56.7 8
vertex 54.6 -56.7 9.2
vertex 54.6 -56.7 8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 41.4 -56.7 8
vertex 41.4 -56.7 9.2
vertex 54.6 -56.7 9.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 41.4 -68.3 8
vertex 54.6 -68.3 9.2
vertex 41.4 -68.3 9.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 41.4 -68.3 8
vertex 54.6 -68.3 8
vertex 54.6 -68.3 9.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 43.1 -58.4 10.4
vertex 52.9 -66.6 10.4
vertex 52.9 -58.4 10.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 43.1 -58.4 10.4
vertex 43.1 -66.6 10.4
vertex 52.9 -66.6 10.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 43.1 -58.4 9.2
vertex 43.1 -66.6 10.4
vertex 43.1 -58.4 10.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 43.1 -58.4 9.2
vertex 43.1 -66.6 9.2
vertex 43.1 -66.6 10.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 52.9 -58.4 9.2
vertex 52.9 -66.6 10.4
vertex 52.9 -66.6 9.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 52.9 -58.4 9.2
vertex 52.9 -58.4 10.4
vertex 52.9 -66.6 10.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43.1 -58.4 9.2
vertex 52.9 -58.4 10.4
vertex 52.9 -58.4 9.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43.1 -58.4 9.2
vertex 43.1 -58.4 10.4
vertex 52.9 -58.4 10.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 43.1 -66.6 9.2
vertex 52.9 -66.6 10.4
vertex 43.1 -66.6 10.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 43.1 -66.6 9.2
vertex 52.9 -66.6 9.2
vertex 52.9 -66.6 10.4
endloop
endfacet
facet normal 0.9 -0.4 0.4
outer loop
vertex 50.5 -62.5 10.4
vertex 48 -62.5 16.4
vertex 49.8 -64.3 10.4
endloop
endfacet
facet normal 0.4 -0.9 0.4
outer loop
vertex 49.8 -64.3 10.4
vertex 48 -62.5 16.4
vertex 48 -65 10.4
endloop
endfacet
facet normal -0.4 -0.9 0.4
outer loop
vertex 48 -65 10.4
vertex 48 -62.5 16.4
vertex 46.2 -64.3 10.4
endloop
endfacet
facet normal -0.9 -0.4 0.4
outer loop
vertex 46.2 -64.3 10.4
vertex 48 -62.5 16.4
vertex 45.5 -62.5 10.4
endloop
endfacet
facet normal -0.9 0.4 0.4
outer loop
vertex 45.5 -62.5 10.4
vertex 48 -62.5 16.4
vertex 46.2 -60.7 10.4
endloop
endfacet
facet normal -0.4 0.9 0.4
outer loop
vertex 46.2 -60.7 10.4
vertex 48 -62.5 16.4
vertex 48 -60 10.4
endloop
endfacet
facet normal 0.4 0.9 0.4
outer loop
vertex 48 -60 10.4
vertex 48 -62.5 16.4
vertex 49.8 -60.7 10.4
endloop
endfacet
facet normal 0.9 0.4 0.4
outer loop
vertex 49.8 -60.7 10.4
vertex 48 -62.5 16.4
vertex 50.5 -62.5 10.4
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex -700 712.5 113.9
vertex -700 662.5 142.8
vertex -650 712.5 96.7
endloop
endfacet
facet normal 0.2 0.5 0.8
outer loop
vertex -650 712.5 96.7
vertex -700 662.5 142.8
vertex -650 662.5 127.9
endloop
endfacet
facet normal -0.2 0.5 0.8
outer loop
vertex -650 712.5 96.7
vertex -650 662.5 127.9
vertex -600 712.5 106.3
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -600 712.5 106.3
vertex -650 662.5 127.9
vertex -600 662.5 108.8
endloop
endfacet
facet normal -0.3 0 0.9
outer loop
vertex -600 712.5 106.3
vertex -600 662.5 108.8
vertex -550 712.5 122.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -550 712.5 122.9
vertex -600 662.5 108.8
vertex -550 662.5 115.4
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex -550 712.5 122.9
vertex -550 662.5 115.4
vertex -500 712.5 141.4
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex -500 712.5 141.4
vertex -550 662.5 115.4
vertex -500 662.5 125
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex -500 712.5 141.4
vertex -500 662.5 125
vertex -450 712.5 147.2
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -450 712.5 147.2
vertex -500 662.5 125
vertex -450 662.5 136.4
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -450 712.5 147.2
vertex -450 662.5 136.4
vertex -400 712.5 155.4
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -400 712.5 155.4
vertex -450 662.5 136.4
vertex -400 662.5 130.1
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex -400 712.5 155.4
vertex -400 662.5 130.1
vertex -350 712.5 152.8
endloop
endfacet
facet normal 0.1 -0.5 0.9
outer loop
vertex -350 712.5 152.8
vertex -400 662.5 130.1
vertex -350 662.5 124.9
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -350 712.5 152.8
vertex -350 662.5 124.9
vertex -300 712.5 128.9
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -300 712.5 128.9
vertex -350 662.5 124.9
vertex -300 662.5 114.5
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -300 712.5 128.9
vertex -300 662.5 114.5
vertex -250 712.5 125.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -250 712.5 125.2
vertex -300 662.5 114.5
vertex -250 662.5 113.5
endloop
endfacet
facet normal 0.2 -0.2 0.9
outer loop
vertex -250 712.5 125.2
vertex -250 662.5 113.5
vertex -200 712.5 113.3
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -200 712.5 113.3
vertex -250 662.5 113.5
vertex -200 662.5 102.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -200 712.5 113.3
vertex -200 662.5 102.1
vertex -150 712.5 112.2
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -150 712.5 112.2
vertex -200 662.5 102.1
vertex -150 662.5 97
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -150 712.5 112.2
vertex -150 662.5 97
vertex -100 712.5 107.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 712.5 107.4
vertex -150 662.5 97
vertex -100 662.5 95.3
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex -100 712.5 107.4
vertex -100 662.5 95.3
vertex -50 712.5 128.9
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex -50 712.5 128.9
vertex -100 662.5 95.3
vertex -50 662.5 108.2
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -50 712.5 128.9
vertex -50 662.5 108.2
vertex 0 712.5 123
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 0 712.5 123
vertex -50 662.5 108.2
vertex 0 662.5 110.8
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 0 712.5 123
vertex 0 662.5 110.8
vertex 50 712.5 140.4
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 50 712.5 140.4
vertex 0 662.5 110.8
vertex 50 662.5 122.9
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 50 712.5 140.4
vertex 50 662.5 122.9
vertex 100 712.5 162.4
endloop
endfacet
facet normal -0.5 -0.2 0.9
outer loop
vertex 100 712.5 162.4
vertex 50 662.5 122.9
vertex 100 662.5 151.2
endloop
endfacet
facet normal -0.5 -0.2 0.8
outer loop
vertex 100 712.5 162.4
vertex 100 662.5 151.2
vertex 150 712.5 195.6
endloop
endfacet
facet normal -0.4 -0.3 0.8
outer loop
vertex 150 712.5 195.6
vertex 100 662.5 151.2
vertex 150 662.5 175.2
endloop
endfacet
facet normal -0.4 -0.4 0.9
outer loop
vertex 150 712.5 195.6
vertex 150 662.5 175.2
vertex 200 712.5 216.6
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 200 712.5 216.6
vertex 150 662.5 175.2
vertex 200 662.5 198.5
endloop
endfacet
facet normal -0.4 -0.3 0.8
outer loop
vertex 200 712.5 216.6
vertex 200 662.5 198.5
vertex 250 712.5 241.9
endloop
endfacet
facet normal -0.5 -0.2 0.8
outer loop
vertex 250 712.5 241.9
vertex 200 662.5 198.5
vertex 250 662.5 228.9
endloop
endfacet
facet normal -0.5 -0.2 0.8
outer loop
vertex 250 712.5 241.9
vertex 250 662.5 228.9
vertex 300 712.5 273
endloop
endfacet
facet normal -0.6 -0.1 0.8
outer loop
vertex 300 712.5 273
vertex 250 662.5 228.9
vertex 300 662.5 264.3
endloop
endfacet
facet normal -0.7 -0.1 0.7
outer loop
vertex 300 712.5 273
vertex 300 662.5 264.3
vertex 350 712.5 326.8
endloop
endfacet
facet normal -0.4 -0.5 0.7
outer loop
vertex 350 712.5 326.8
vertex 300 662.5 264.3
vertex 350 662.5 294.1
endloop
endfacet
facet normal -0.6 -0.4 0.7
outer loop
vertex 350 712.5 326.8
vertex 350 662.5 294.1
vertex 400 712.5 371.4
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 400 712.5 371.4
vertex 350 662.5 294.1
vertex 400 662.5 351.1
endloop
endfacet
facet normal -0.7 -0.3 0.7
outer loop
vertex 400 712.5 371.4
vertex 400 662.5 351.1
vertex 450 712.5 423.6
endloop
endfacet
facet normal -0.7 -0.2 0.6
outer loop
vertex 450 712.5 423.6
vertex 400 662.5 351.1
vertex 450 662.5 408
endloop
endfacet
facet normal -0.6 -0.2 0.7
outer loop
vertex 450 712.5 423.6
vertex 450 662.5 408
vertex 500 712.5 468
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 500 712.5 468
vertex 450 662.5 408
vertex 500 662.5 434.2
endloop
endfacet
facet normal 0.2 -0.6 0.8
outer loop
vertex 500 712.5 468
vertex 500 662.5 434.2
vertex 550 712.5 457.1
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 550 712.5 457.1
vertex 500 662.5 434.2
vertex 550 662.5 435.5
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 550 712.5 457.1
vertex 550 662.5 435.5
vertex 600 712.5 472.7
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 600 712.5 472.7
vertex 550 662.5 435.5
vertex 600 662.5 460.8
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 600 712.5 472.7
vertex 600 662.5 460.8
vertex 650 712.5 485.4
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 650 712.5 485.4
vertex 600 662.5 460.8
vertex 650 662.5 463.5
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex 650 712.5 485.4
vertex 650 662.5 463.5
vertex 700 712.5 476.6
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex 700 712.5 476.6
vertex 650 662.5 463.5
vertex 700 662.5 459.4
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex 700 712.5 476.6
vertex 700 662.5 459.4
vertex 750 712.5 469.4
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex 750 712.5 469.4
vertex 700 662.5 459.4
vertex 750 662.5 455.6
endloop
endfacet
facet normal 0.5 -0.2 0.8
outer loop
vertex 750 712.5 469.4
vertex 750 662.5 455.6
vertex 800 712.5 439.7
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex 800 712.5 439.7
vertex 750 662.5 455.6
vertex 800 662.5 447.5
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -700 662.5 142.8
vertex -700 612.5 149.5
vertex -650 662.5 127.9
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -650 662.5 127.9
vertex -700 612.5 149.5
vertex -650 612.5 136.9
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -650 662.5 127.9
vertex -650 612.5 136.9
vertex -600 662.5 108.8
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -600 662.5 108.8
vertex -650 612.5 136.9
vertex -600 612.5 119.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -600 662.5 108.8
vertex -600 612.5 119.4
vertex -550 662.5 115.4
endloop
endfacet
facet normal 0.3 -0.2 1
outer loop
vertex -550 662.5 115.4
vertex -600 612.5 119.4
vertex -550 612.5 106
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -550 662.5 115.4
vertex -550 612.5 106
vertex -500 662.5 125
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex -500 662.5 125
vertex -550 612.5 106
vertex -500 612.5 109.9
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex -500 662.5 125
vertex -500 612.5 109.9
vertex -450 662.5 136.4
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex -450 662.5 136.4
vertex -500 612.5 109.9
vertex -450 612.5 114.5
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -450 662.5 136.4
vertex -450 612.5 114.5
vertex -400 662.5 130.1
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -400 662.5 130.1
vertex -450 612.5 114.5
vertex -400 612.5 118
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -400 662.5 130.1
vertex -400 612.5 118
vertex -350 662.5 124.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -350 662.5 124.9
vertex -400 612.5 118
vertex -350 612.5 114
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -350 662.5 124.9
vertex -350 612.5 114
vertex -300 662.5 114.5
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -300 662.5 114.5
vertex -350 612.5 114
vertex -300 612.5 104.3
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -300 662.5 114.5
vertex -300 612.5 104.3
vertex -250 662.5 113.5
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -250 662.5 113.5
vertex -300 612.5 104.3
vertex -250 612.5 91.1
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -250 662.5 113.5
vertex -250 612.5 91.1
vertex -200 662.5 102.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -200 662.5 102.1
vertex -250 612.5 91.1
vertex -200 612.5 90.7
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -200 662.5 102.1
vertex -200 612.5 90.7
vertex -150 662.5 97
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -150 662.5 97
vertex -200 612.5 90.7
vertex -150 612.5 82.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -150 662.5 97
vertex -150 612.5 82.5
vertex -100 662.5 95.3
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 662.5 95.3
vertex -150 612.5 82.5
vertex -100 612.5 83.8
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex -100 662.5 95.3
vertex -100 612.5 83.8
vertex -50 662.5 108.2
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex -50 662.5 108.2
vertex -100 612.5 83.8
vertex -50 612.5 91.5
endloop
endfacet
facet normal 0 -0.3 0.9
outer loop
vertex -50 662.5 108.2
vertex -50 612.5 91.5
vertex 0 662.5 110.8
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 0 662.5 110.8
vertex -50 612.5 91.5
vertex 0 612.5 101
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 0 662.5 110.8
vertex 0 612.5 101
vertex 50 662.5 122.9
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 50 662.5 122.9
vertex 0 612.5 101
vertex 50 612.5 113.8
endloop
endfacet
facet normal -0.5 -0.2 0.9
outer loop
vertex 50 662.5 122.9
vertex 50 612.5 113.8
vertex 100 662.5 151.2
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 100 662.5 151.2
vertex 50 612.5 113.8
vertex 100 612.5 134.4
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 100 662.5 151.2
vertex 100 612.5 134.4
vertex 150 662.5 175.2
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 150 662.5 175.2
vertex 100 612.5 134.4
vertex 150 612.5 145.1
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 150 662.5 175.2
vertex 150 612.5 145.1
vertex 200 662.5 198.5
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 200 662.5 198.5
vertex 150 612.5 145.1
vertex 200 612.5 168.5
endloop
endfacet
facet normal -0.5 -0.5 0.8
outer loop
vertex 200 662.5 198.5
vertex 200 612.5 168.5
vertex 250 662.5 228.9
endloop
endfacet
facet normal -0.6 -0.4 0.8
outer loop
vertex 250 662.5 228.9
vertex 200 612.5 168.5
vertex 250 612.5 205.3
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 250 662.5 228.9
vertex 250 612.5 205.3
vertex 300 662.5 264.3
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 300 662.5 264.3
vertex 250 612.5 205.3
vertex 300 612.5 232.9
endloop
endfacet
facet normal -0.5 -0.5 0.8
outer loop
vertex 300 662.5 264.3
vertex 300 612.5 232.9
vertex 350 662.5 294.1
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 350 662.5 294.1
vertex 300 612.5 232.9
vertex 350 612.5 266.9
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 350 662.5 294.1
vertex 350 612.5 266.9
vertex 400 662.5 351.1
endloop
endfacet
facet normal -0.8 -0.2 0.6
outer loop
vertex 400 662.5 351.1
vertex 350 612.5 266.9
vertex 400 612.5 331.3
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 400 662.5 351.1
vertex 400 612.5 331.3
vertex 450 662.5 408
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 450 662.5 408
vertex 400 612.5 331.3
vertex 450 612.5 368.2
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 450 662.5 408
vertex 450 612.5 368.2
vertex 500 662.5 434.2
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 500 662.5 434.2
vertex 450 612.5 368.2
vertex 500 612.5 392.8
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex 500 662.5 434.2
vertex 500 612.5 392.8
vertex 550 662.5 435.5
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 550 662.5 435.5
vertex 500 612.5 392.8
vertex 550 612.5 404.3
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 550 662.5 435.5
vertex 550 612.5 404.3
vertex 600 662.5 460.8
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 600 662.5 460.8
vertex 550 612.5 404.3
vertex 600 612.5 433.9
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex 600 662.5 460.8
vertex 600 612.5 433.9
vertex 650 662.5 463.5
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 650 662.5 463.5
vertex 600 612.5 433.9
vertex 650 612.5 440.4
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 650 662.5 463.5
vertex 650 612.5 440.4
vertex 700 662.5 459.4
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 700 662.5 459.4
vertex 650 612.5 440.4
vertex 700 612.5 446.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 700 662.5 459.4
vertex 700 612.5 446.9
vertex 750 662.5 455.6
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex 750 662.5 455.6
vertex 700 612.5 446.9
vertex 750 612.5 440.8
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex 750 662.5 455.6
vertex 750 612.5 440.8
vertex 800 662.5 447.5
endloop
endfacet
facet normal 0.4 -0.5 0.8
outer loop
vertex 800 662.5 447.5
vertex 750 612.5 440.8
vertex 800 612.5 417.9
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -700 612.5 149.5
vertex -700 562.5 172.7
vertex -650 612.5 136.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -650 612.5 136.9
vertex -700 562.5 172.7
vertex -650 562.5 154
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -650 612.5 136.9
vertex -650 562.5 154
vertex -600 612.5 119.4
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -600 612.5 119.4
vertex -650 562.5 154
vertex -600 562.5 130.2
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -600 612.5 119.4
vertex -600 562.5 130.2
vertex -550 612.5 106
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -550 612.5 106
vertex -600 562.5 130.2
vertex -550 562.5 110
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -550 612.5 106
vertex -550 562.5 110
vertex -500 612.5 109.9
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -500 612.5 109.9
vertex -550 562.5 110
vertex -500 562.5 94.8
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex -500 612.5 109.9
vertex -500 562.5 94.8
vertex -450 612.5 114.5
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex -450 612.5 114.5
vertex -500 562.5 94.8
vertex -450 562.5 98.5
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex -450 612.5 114.5
vertex -450 562.5 98.5
vertex -400 612.5 118
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -400 612.5 118
vertex -450 562.5 98.5
vertex -400 562.5 105.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -400 612.5 118
vertex -400 562.5 105.3
vertex -350 612.5 114
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -350 612.5 114
vertex -400 562.5 105.3
vertex -350 562.5 102.2
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -350 612.5 114
vertex -350 562.5 102.2
vertex -300 612.5 104.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -300 612.5 104.3
vertex -350 562.5 102.2
vertex -300 562.5 94.9
endloop
endfacet
facet normal 0.3 -0.2 1
outer loop
vertex -300 612.5 104.3
vertex -300 562.5 94.9
vertex -250 612.5 91.1
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -250 612.5 91.1
vertex -300 562.5 94.9
vertex -250 562.5 82.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -250 612.5 91.1
vertex -250 562.5 82.5
vertex -200 612.5 90.7
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -200 612.5 90.7
vertex -250 562.5 82.5
vertex -200 562.5 78.2
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -200 612.5 90.7
vertex -200 562.5 78.2
vertex -150 612.5 82.5
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -150 612.5 82.5
vertex -200 562.5 78.2
vertex -150 562.5 72.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 612.5 82.5
vertex -150 562.5 72.5
vertex -100 612.5 83.8
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 612.5 83.8
vertex -150 562.5 72.5
vertex -100 562.5 73.4
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -100 612.5 83.8
vertex -100 562.5 73.4
vertex -50 612.5 91.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -50 612.5 91.5
vertex -100 562.5 73.4
vertex -50 562.5 75.7
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex -50 612.5 91.5
vertex -50 562.5 75.7
vertex 0 612.5 101
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 0 612.5 101
vertex -50 562.5 75.7
vertex 0 562.5 88.5
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 0 612.5 101
vertex 0 562.5 88.5
vertex 50 612.5 113.8
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 50 612.5 113.8
vertex 0 562.5 88.5
vertex 50 562.5 97.6
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 50 612.5 113.8
vertex 50 562.5 97.6
vertex 100 612.5 134.4
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 100 612.5 134.4
vertex 50 562.5 97.6
vertex 100 562.5 111.1
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 100 612.5 134.4
vertex 100 562.5 111.1
vertex 150 612.5 145.1
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 150 612.5 145.1
vertex 100 562.5 111.1
vertex 150 562.5 125.5
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 150 612.5 145.1
vertex 150 562.5 125.5
vertex 200 612.5 168.5
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 200 612.5 168.5
vertex 150 562.5 125.5
vertex 200 562.5 148.1
endloop
endfacet
facet normal -0.6 -0.3 0.8
outer loop
vertex 200 612.5 168.5
vertex 200 562.5 148.1
vertex 250 612.5 205.3
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 250 612.5 205.3
vertex 200 562.5 148.1
vertex 250 562.5 172.6
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 250 612.5 205.3
vertex 250 562.5 172.6
vertex 300 612.5 232.9
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 300 612.5 232.9
vertex 250 562.5 172.6
vertex 300 562.5 204.4
endloop
endfacet
facet normal -0.5 -0.4 0.7
outer loop
vertex 300 612.5 232.9
vertex 300 562.5 204.4
vertex 350 612.5 266.9
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 350 612.5 266.9
vertex 300 562.5 204.4
vertex 350 562.5 248.6
endloop
endfacet
facet normal -0.8 -0.2 0.6
outer loop
vertex 350 612.5 266.9
vertex 350 562.5 248.6
vertex 400 612.5 331.3
endloop
endfacet
facet normal -0.6 -0.5 0.6
outer loop
vertex 400 612.5 331.3
vertex 350 562.5 248.6
vertex 400 562.5 296.3
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 400 612.5 331.3
vertex 400 562.5 296.3
vertex 450 612.5 368.2
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 450 612.5 368.2
vertex 400 562.5 296.3
vertex 450 562.5 316.7
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 450 612.5 368.2
vertex 450 562.5 316.7
vertex 500 612.5 392.8
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 500 612.5 392.8
vertex 450 562.5 316.7
vertex 500 562.5 348.7
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 500 612.5 392.8
vertex 500 562.5 348.7
vertex 550 612.5 404.3
endloop
endfacet
facet normal -0.3 -0.6 0.8
outer loop
vertex 550 612.5 404.3
vertex 500 562.5 348.7
vertex 550 562.5 365.8
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 550 612.5 404.3
vertex 550 562.5 365.8
vertex 600 612.5 433.9
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 600 612.5 433.9
vertex 550 562.5 365.8
vertex 600 562.5 382.8
endloop
endfacet
facet normal -0.1 -0.7 0.7
outer loop
vertex 600 612.5 433.9
vertex 600 562.5 382.8
vertex 650 612.5 440.4
endloop
endfacet
facet normal 0.1 -0.8 0.6
outer loop
vertex 650 612.5 440.4
vertex 600 562.5 382.8
vertex 650 562.5 374.1
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 650 612.5 440.4
vertex 650 562.5 374.1
vertex 700 612.5 446.9
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 700 612.5 446.9
vertex 650 562.5 374.1
vertex 700 562.5 385
endloop
endfacet
facet normal 0.1 -0.8 0.6
outer loop
vertex 700 612.5 446.9
vertex 700 562.5 385
vertex 750 612.5 440.8
endloop
endfacet
facet normal -0.3 -0.6 0.8
outer loop
vertex 750 612.5 440.8
vertex 700 562.5 385
vertex 750 562.5 403.6
endloop
endfacet
facet normal 0.3 -0.6 0.8
outer loop
vertex 750 612.5 440.8
vertex 750 562.5 403.6
vertex 800 612.5 417.9
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex 800 612.5 417.9
vertex 750 562.5 403.6
vertex 800 562.5 393.3
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -700 562.5 172.7
vertex -700 512.5 179.8
vertex -650 562.5 154
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -650 562.5 154
vertex -700 512.5 179.8
vertex -650 512.5 164
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -650 562.5 154
vertex -650 512.5 164
vertex -600 562.5 130.2
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -600 562.5 130.2
vertex -650 512.5 164
vertex -600 512.5 142.6
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -600 562.5 130.2
vertex -600 512.5 142.6
vertex -550 562.5 110
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -550 562.5 110
vertex -600 512.5 142.6
vertex -550 512.5 117.7
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -550 562.5 110
vertex -550 512.5 117.7
vertex -500 562.5 94.8
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -500 562.5 94.8
vertex -550 512.5 117.7
vertex -500 512.5 98.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -500 562.5 94.8
vertex -500 512.5 98.5
vertex -450 562.5 98.5
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -450 562.5 98.5
vertex -500 512.5 98.5
vertex -450 512.5 86.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -450 562.5 98.5
vertex -450 512.5 86.9
vertex -400 562.5 105.3
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex -400 562.5 105.3
vertex -450 512.5 86.9
vertex -400 512.5 86.3
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -400 562.5 105.3
vertex -400 512.5 86.3
vertex -350 562.5 102.2
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -350 562.5 102.2
vertex -400 512.5 86.3
vertex -350 512.5 81.3
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -350 562.5 102.2
vertex -350 512.5 81.3
vertex -300 562.5 94.9
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -300 562.5 94.9
vertex -350 512.5 81.3
vertex -300 512.5 77.7
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -300 562.5 94.9
vertex -300 512.5 77.7
vertex -250 562.5 82.5
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -250 562.5 82.5
vertex -300 512.5 77.7
vertex -250 512.5 68.7
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -250 562.5 82.5
vertex -250 512.5 68.7
vertex -200 562.5 78.2
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -200 562.5 78.2
vertex -250 512.5 68.7
vertex -200 512.5 62.3
endloop
endfacet
facet normal 0.1 -0.3 0.9
outer loop
vertex -200 562.5 78.2
vertex -200 512.5 62.3
vertex -150 562.5 72.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 562.5 72.5
vertex -200 512.5 62.3
vertex -150 512.5 61.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 562.5 72.5
vertex -150 512.5 61.4
vertex -100 562.5 73.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 562.5 73.4
vertex -150 512.5 61.4
vertex -100 512.5 62.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 562.5 73.4
vertex -100 512.5 62.1
vertex -50 562.5 75.7
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -50 562.5 75.7
vertex -100 512.5 62.1
vertex -50 512.5 65.9
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex -50 562.5 75.7
vertex -50 512.5 65.9
vertex 0 562.5 88.5
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 0 562.5 88.5
vertex -50 512.5 65.9
vertex 0 512.5 72.4
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 0 562.5 88.5
vertex 0 512.5 72.4
vertex 50 562.5 97.6
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 50 562.5 97.6
vertex 0 512.5 72.4
vertex 50 512.5 75.7
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 50 562.5 97.6
vertex 50 512.5 75.7
vertex 100 562.5 111.1
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 100 562.5 111.1
vertex 50 512.5 75.7
vertex 100 512.5 94
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 100 562.5 111.1
vertex 100 512.5 94
vertex 150 562.5 125.5
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 150 562.5 125.5
vertex 100 512.5 94
vertex 150 512.5 104.5
endloop
endfacet
facet normal -0.4 -0.4 0.9
outer loop
vertex 150 562.5 125.5
vertex 150 512.5 104.5
vertex 200 562.5 148.1
endloop
endfacet
facet normal -0.3 -0.4 0.8
outer loop
vertex 200 562.5 148.1
vertex 150 512.5 104.5
vertex 200 512.5 122.4
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 200 562.5 148.1
vertex 200 512.5 122.4
vertex 250 562.5 172.6
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 250 562.5 172.6
vertex 200 512.5 122.4
vertex 250 512.5 149.6
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 250 562.5 172.6
vertex 250 512.5 149.6
vertex 300 562.5 204.4
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 300 562.5 204.4
vertex 250 512.5 149.6
vertex 300 512.5 181.5
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 300 562.5 204.4
vertex 300 512.5 181.5
vertex 350 562.5 248.6
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 350 562.5 248.6
vertex 300 512.5 181.5
vertex 350 512.5 215.4
endloop
endfacet
facet normal -0.6 -0.4 0.7
outer loop
vertex 350 562.5 248.6
vertex 350 512.5 215.4
vertex 400 562.5 296.3
endloop
endfacet
facet normal -0.5 -0.6 0.7
outer loop
vertex 400 562.5 296.3
vertex 350 512.5 215.4
vertex 400 512.5 251.3
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 400 562.5 296.3
vertex 400 512.5 251.3
vertex 450 562.5 316.7
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 450 562.5 316.7
vertex 400 512.5 251.3
vertex 450 512.5 265.2
endloop
endfacet
facet normal -0.4 -0.7 0.6
outer loop
vertex 450 562.5 316.7
vertex 450 512.5 265.2
vertex 500 562.5 348.7
endloop
endfacet
facet normal -0.3 -0.7 0.6
outer loop
vertex 500 562.5 348.7
vertex 450 512.5 265.2
vertex 500 512.5 292.5
endloop
endfacet
facet normal -0.2 -0.7 0.6
outer loop
vertex 500 562.5 348.7
vertex 500 512.5 292.5
vertex 550 562.5 365.8
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 550 562.5 365.8
vertex 500 512.5 292.5
vertex 550 512.5 297.1
endloop
endfacet
facet normal -0.2 -0.8 0.6
outer loop
vertex 550 562.5 365.8
vertex 550 512.5 297.1
vertex 600 562.5 382.8
endloop
endfacet
facet normal -0.5 -0.6 0.6
outer loop
vertex 600 562.5 382.8
vertex 550 512.5 297.1
vertex 600 512.5 334.7
endloop
endfacet
facet normal 0.1 -0.7 0.7
outer loop
vertex 600 562.5 382.8
vertex 600 512.5 334.7
vertex 650 562.5 374.1
endloop
endfacet
facet normal -0.1 -0.5 0.8
outer loop
vertex 650 562.5 374.1
vertex 600 512.5 334.7
vertex 650 512.5 341.9
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 650 562.5 374.1
vertex 650 512.5 341.9
vertex 700 562.5 385
endloop
endfacet
facet normal -0.5 -0.2 0.8
outer loop
vertex 700 562.5 385
vertex 650 512.5 341.9
vertex 700 512.5 372
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 700 562.5 385
vertex 700 512.5 372
vertex 750 562.5 403.6
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex 750 562.5 403.6
vertex 700 512.5 372
vertex 750 512.5 362.2
endloop
endfacet
facet normal 0.2 -0.6 0.8
outer loop
vertex 750 562.5 403.6
vertex 750 512.5 362.2
vertex 800 562.5 393.3
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 800 562.5 393.3
vertex 750 512.5 362.2
vertex 800 512.5 371.1
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -700 512.5 179.8
vertex -700 462.5 152.4
vertex -650 512.5 164
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -650 512.5 164
vertex -700 462.5 152.4
vertex -650 462.5 141.2
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -650 512.5 164
vertex -650 462.5 141.2
vertex -600 512.5 142.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -600 512.5 142.6
vertex -650 462.5 141.2
vertex -600 462.5 146.9
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -600 512.5 142.6
vertex -600 462.5 146.9
vertex -550 512.5 117.7
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -550 512.5 117.7
vertex -600 462.5 146.9
vertex -550 462.5 131.8
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -550 512.5 117.7
vertex -550 462.5 131.8
vertex -500 512.5 98.5
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -500 512.5 98.5
vertex -550 462.5 131.8
vertex -500 462.5 106.8
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -500 512.5 98.5
vertex -500 462.5 106.8
vertex -450 512.5 86.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -450 512.5 86.9
vertex -500 462.5 106.8
vertex -450 462.5 94.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -450 512.5 86.9
vertex -450 462.5 94.7
vertex -400 512.5 86.3
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -400 512.5 86.3
vertex -450 462.5 94.7
vertex -400 462.5 82.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -400 512.5 86.3
vertex -400 462.5 82.1
vertex -350 512.5 81.3
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -350 512.5 81.3
vertex -400 462.5 82.1
vertex -350 462.5 68.3
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -350 512.5 81.3
vertex -350 462.5 68.3
vertex -300 512.5 77.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -300 512.5 77.7
vertex -350 462.5 68.3
vertex -300 462.5 70.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -300 512.5 77.7
vertex -300 462.5 70.4
vertex -250 512.5 68.7
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -250 512.5 68.7
vertex -300 462.5 70.4
vertex -250 462.5 60.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -250 512.5 68.7
vertex -250 462.5 60.3
vertex -200 512.5 62.3
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -200 512.5 62.3
vertex -250 462.5 60.3
vertex -200 462.5 54.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -200 512.5 62.3
vertex -200 462.5 54.4
vertex -150 512.5 61.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 512.5 61.4
vertex -200 462.5 54.4
vertex -150 462.5 52.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 512.5 61.4
vertex -150 462.5 52.2
vertex -100 512.5 62.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 512.5 62.1
vertex -150 462.5 52.2
vertex -100 462.5 50.8
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -100 512.5 62.1
vertex -100 462.5 50.8
vertex -50 512.5 65.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -50 512.5 65.9
vertex -100 462.5 50.8
vertex -50 462.5 55.7
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -50 512.5 65.9
vertex -50 462.5 55.7
vertex 0 512.5 72.4
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 0 512.5 72.4
vertex -50 462.5 55.7
vertex 0 462.5 53.1
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 0 512.5 72.4
vertex 0 462.5 53.1
vertex 50 512.5 75.7
endloop
endfacet
facet normal -0.2 -0.3 1
outer loop
vertex 50 512.5 75.7
vertex 0 462.5 53.1
vertex 50 462.5 61.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 50 512.5 75.7
vertex 50 462.5 61.9
vertex 100 512.5 94
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 100 512.5 94
vertex 50 462.5 61.9
vertex 100 462.5 74.7
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 100 512.5 94
vertex 100 462.5 74.7
vertex 150 512.5 104.5
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 150 512.5 104.5
vertex 100 462.5 74.7
vertex 150 462.5 87.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 150 512.5 104.5
vertex 150 462.5 87.9
vertex 200 512.5 122.4
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 200 512.5 122.4
vertex 150 462.5 87.9
vertex 200 462.5 100.9
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 200 512.5 122.4
vertex 200 462.5 100.9
vertex 250 512.5 149.6
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 250 512.5 149.6
vertex 200 462.5 100.9
vertex 250 462.5 120.6
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 250 512.5 149.6
vertex 250 462.5 120.6
vertex 300 512.5 181.5
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 300 512.5 181.5
vertex 250 462.5 120.6
vertex 300 462.5 151.9
endloop
endfacet
facet normal -0.5 -0.4 0.7
outer loop
vertex 300 512.5 181.5
vertex 300 462.5 151.9
vertex 350 512.5 215.4
endloop
endfacet
facet normal -0.4 -0.5 0.7
outer loop
vertex 350 512.5 215.4
vertex 300 462.5 151.9
vertex 350 462.5 179.3
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 350 512.5 215.4
vertex 350 462.5 179.3
vertex 400 512.5 251.3
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 400 512.5 251.3
vertex 350 462.5 179.3
vertex 400 462.5 202.7
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 400 512.5 251.3
vertex 400 462.5 202.7
vertex 450 512.5 265.2
endloop
endfacet
facet normal -0.4 -0.5 0.7
outer loop
vertex 450 512.5 265.2
vertex 400 462.5 202.7
vertex 450 462.5 230.9
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 450 512.5 265.2
vertex 450 462.5 230.9
vertex 500 512.5 292.5
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 500 512.5 292.5
vertex 450 462.5 230.9
vertex 500 462.5 251.9
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 500 512.5 292.5
vertex 500 462.5 251.9
vertex 550 512.5 297.1
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 550 512.5 297.1
vertex 500 462.5 251.9
vertex 550 462.5 257
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 550 512.5 297.1
vertex 550 462.5 257
vertex 600 512.5 334.7
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 600 512.5 334.7
vertex 550 462.5 257
vertex 600 462.5 296.4
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 600 512.5 334.7
vertex 600 462.5 296.4
vertex 650 512.5 341.9
endloop
endfacet
facet normal -0.4 -0.3 0.8
outer loop
vertex 650 512.5 341.9
vertex 600 462.5 296.4
vertex 650 462.5 321.6
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex 650 512.5 341.9
vertex 650 462.5 321.6
vertex 700 512.5 372
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 700 512.5 372
vertex 650 462.5 321.6
vertex 700 462.5 340.2
endloop
endfacet
facet normal 0.2 -0.5 0.8
outer loop
vertex 700 512.5 372
vertex 700 462.5 340.2
vertex 750 512.5 362.2
endloop
endfacet
facet normal 0.2 -0.5 0.8
outer loop
vertex 750 512.5 362.2
vertex 700 462.5 340.2
vertex 750 462.5 329.7
endloop
endfacet
facet normal -0.1 -0.5 0.8
outer loop
vertex 750 512.5 362.2
vertex 750 462.5 329.7
vertex 800 512.5 371.1
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 800 512.5 371.1
vertex 750 462.5 329.7
vertex 800 462.5 349.3
endloop
endfacet
facet normal 0.2 -0.7 0.7
outer loop
vertex -700 462.5 152.4
vertex -700 412.5 108.3
vertex -650 462.5 141.2
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex -650 462.5 141.2
vertex -700 412.5 108.3
vertex -650 412.5 103.3
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex -650 462.5 141.2
vertex -650 412.5 103.3
vertex -600 462.5 146.9
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex -600 462.5 146.9
vertex -650 412.5 103.3
vertex -600 412.5 119.2
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -600 462.5 146.9
vertex -600 412.5 119.2
vertex -550 462.5 131.8
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -550 462.5 131.8
vertex -600 412.5 119.2
vertex -550 412.5 118.3
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -550 462.5 131.8
vertex -550 412.5 118.3
vertex -500 462.5 106.8
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -500 462.5 106.8
vertex -550 412.5 118.3
vertex -500 412.5 105.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -500 462.5 106.8
vertex -500 412.5 105.7
vertex -450 462.5 94.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -450 462.5 94.7
vertex -500 412.5 105.7
vertex -450 412.5 96.3
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -450 462.5 94.7
vertex -450 412.5 96.3
vertex -400 462.5 82.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -400 462.5 82.1
vertex -450 412.5 96.3
vertex -400 412.5 83.2
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -400 462.5 82.1
vertex -400 412.5 83.2
vertex -350 462.5 68.3
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -350 462.5 68.3
vertex -400 412.5 83.2
vertex -350 412.5 67.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -350 462.5 68.3
vertex -350 412.5 67.3
vertex -300 462.5 70.4
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -300 462.5 70.4
vertex -350 412.5 67.3
vertex -300 412.5 62.7
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -300 462.5 70.4
vertex -300 412.5 62.7
vertex -250 462.5 60.3
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -250 462.5 60.3
vertex -300 412.5 62.7
vertex -250 412.5 54.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -250 462.5 60.3
vertex -250 412.5 54.8
vertex -200 462.5 54.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -200 462.5 54.4
vertex -250 412.5 54.8
vertex -200 412.5 47.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -200 462.5 54.4
vertex -200 412.5 47.3
vertex -150 462.5 52.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -150 462.5 52.2
vertex -200 412.5 47.3
vertex -150 412.5 45.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -150 462.5 52.2
vertex -150 412.5 45.2
vertex -100 462.5 50.8
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -100 462.5 50.8
vertex -150 412.5 45.2
vertex -100 412.5 42.3
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex -100 462.5 50.8
vertex -100 412.5 42.3
vertex -50 462.5 55.7
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -50 462.5 55.7
vertex -100 412.5 42.3
vertex -50 412.5 44.6
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -50 462.5 55.7
vertex -50 412.5 44.6
vertex 0 462.5 53.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 0 462.5 53.1
vertex -50 412.5 44.6
vertex 0 412.5 46.2
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 0 462.5 53.1
vertex 0 412.5 46.2
vertex 50 462.5 61.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 50 462.5 61.9
vertex 0 412.5 46.2
vertex 50 412.5 49.7
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 50 462.5 61.9
vertex 50 412.5 49.7
vertex 100 462.5 74.7
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 100 462.5 74.7
vertex 50 412.5 49.7
vertex 100 412.5 61.9
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 100 462.5 74.7
vertex 100 412.5 61.9
vertex 150 462.5 87.9
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 150 462.5 87.9
vertex 100 412.5 61.9
vertex 150 412.5 69.7
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 150 462.5 87.9
vertex 150 412.5 69.7
vertex 200 462.5 100.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 200 462.5 100.9
vertex 150 412.5 69.7
vertex 200 412.5 83.6
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 200 462.5 100.9
vertex 200 412.5 83.6
vertex 250 462.5 120.6
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 250 462.5 120.6
vertex 200 412.5 83.6
vertex 250 412.5 97.7
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 250 462.5 120.6
vertex 250 412.5 97.7
vertex 300 462.5 151.9
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 300 462.5 151.9
vertex 250 412.5 97.7
vertex 300 412.5 120.4
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 300 462.5 151.9
vertex 300 412.5 120.4
vertex 350 462.5 179.3
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 350 462.5 179.3
vertex 300 412.5 120.4
vertex 350 412.5 133.8
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 350 462.5 179.3
vertex 350 412.5 133.8
vertex 400 462.5 202.7
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 400 462.5 202.7
vertex 350 412.5 133.8
vertex 400 412.5 163.9
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 400 462.5 202.7
vertex 400 412.5 163.9
vertex 450 462.5 230.9
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 450 462.5 230.9
vertex 400 412.5 163.9
vertex 450 412.5 197.1
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 450 462.5 230.9
vertex 450 412.5 197.1
vertex 500 462.5 251.9
endloop
endfacet
facet normal -0.1 -0.7 0.7
outer loop
vertex 500 462.5 251.9
vertex 450 412.5 197.1
vertex 500 412.5 201.8
endloop
endfacet
facet normal -0.1 -0.7 0.7
outer loop
vertex 500 462.5 251.9
vertex 500 412.5 201.8
vertex 550 462.5 257
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex 550 462.5 257
vertex 500 412.5 201.8
vertex 550 412.5 236.4
endloop
endfacet
facet normal -0.6 -0.3 0.7
outer loop
vertex 550 462.5 257
vertex 550 412.5 236.4
vertex 600 462.5 296.4
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 600 462.5 296.4
vertex 550 412.5 236.4
vertex 600 412.5 270.1
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 600 462.5 296.4
vertex 600 412.5 270.1
vertex 650 462.5 321.6
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 650 462.5 321.6
vertex 600 412.5 270.1
vertex 650 412.5 285.2
endloop
endfacet
facet normal -0.3 -0.6 0.8
outer loop
vertex 650 462.5 321.6
vertex 650 412.5 285.2
vertex 700 462.5 340.2
endloop
endfacet
facet normal 0 -0.7 0.7
outer loop
vertex 700 462.5 340.2
vertex 650 412.5 285.2
vertex 700 412.5 286
endloop
endfacet
facet normal 0.1 -0.7 0.7
outer loop
vertex 700 462.5 340.2
vertex 700 412.5 286
vertex 750 462.5 329.7
endloop
endfacet
facet normal -0.4 -0.3 0.8
outer loop
vertex 750 462.5 329.7
vertex 700 412.5 286
vertex 750 412.5 311
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 750 462.5 329.7
vertex 750 412.5 311
vertex 800 462.5 349.3
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 800 462.5 349.3
vertex 750 412.5 311
vertex 800 412.5 314.3
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -700 412.5 108.3
vertex -700 362.5 86.8
vertex -650 412.5 103.3
endloop
endfacet
facet normal 0.2 -0.5 0.9
outer loop
vertex -650 412.5 103.3
vertex -700 362.5 86.8
vertex -650 362.5 75.8
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex -650 412.5 103.3
vertex -650 362.5 75.8
vertex -600 412.5 119.2
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex -600 412.5 119.2
vertex -650 362.5 75.8
vertex -600 362.5 80.7
endloop
endfacet
facet normal 0 -0.6 0.8
outer loop
vertex -600 412.5 119.2
vertex -600 362.5 80.7
vertex -550 412.5 118.3
endloop
endfacet
facet normal -0.1 -0.5 0.8
outer loop
vertex -550 412.5 118.3
vertex -600 362.5 80.7
vertex -550 362.5 85.9
endloop
endfacet
facet normal 0.2 -0.5 0.8
outer loop
vertex -550 412.5 118.3
vertex -550 362.5 85.9
vertex -500 412.5 105.7
endloop
endfacet
facet normal 0 -0.3 0.9
outer loop
vertex -500 412.5 105.7
vertex -550 362.5 85.9
vertex -500 362.5 87
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -500 412.5 105.7
vertex -500 362.5 87
vertex -450 412.5 96.3
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -450 412.5 96.3
vertex -500 362.5 87
vertex -450 362.5 77.7
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -450 412.5 96.3
vertex -450 362.5 77.7
vertex -400 412.5 83.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -400 412.5 83.2
vertex -450 362.5 77.7
vertex -400 362.5 70.4
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -400 412.5 83.2
vertex -400 362.5 70.4
vertex -350 412.5 67.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -350 412.5 67.3
vertex -400 362.5 70.4
vertex -350 362.5 62.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -350 412.5 67.3
vertex -350 362.5 62.8
vertex -300 412.5 62.7
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -300 412.5 62.7
vertex -350 362.5 62.8
vertex -300 362.5 59.7
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -300 412.5 62.7
vertex -300 362.5 59.7
vertex -250 412.5 54.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -250 412.5 54.8
vertex -300 362.5 59.7
vertex -250 362.5 51.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -250 412.5 54.8
vertex -250 362.5 51.5
vertex -200 412.5 47.3
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -200 412.5 47.3
vertex -250 362.5 51.5
vertex -200 362.5 42.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -200 412.5 47.3
vertex -200 362.5 42.3
vertex -150 412.5 45.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -150 412.5 45.2
vertex -200 362.5 42.3
vertex -150 362.5 34.8
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -150 412.5 45.2
vertex -150 362.5 34.8
vertex -100 412.5 42.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -100 412.5 42.3
vertex -150 362.5 34.8
vertex -100 362.5 36.6
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -100 412.5 42.3
vertex -100 362.5 36.6
vertex -50 412.5 44.6
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -50 412.5 44.6
vertex -100 362.5 36.6
vertex -50 362.5 36.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -50 412.5 44.6
vertex -50 362.5 36.4
vertex 0 412.5 46.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 0 412.5 46.2
vertex -50 362.5 36.4
vertex 0 362.5 40.1
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 0 412.5 46.2
vertex 0 362.5 40.1
vertex 50 412.5 49.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 50 412.5 49.7
vertex 0 362.5 40.1
vertex 50 362.5 45.1
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 50 412.5 49.7
vertex 50 362.5 45.1
vertex 100 412.5 61.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 100 412.5 61.9
vertex 50 362.5 45.1
vertex 100 362.5 52.7
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 100 412.5 61.9
vertex 100 362.5 52.7
vertex 150 412.5 69.7
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex 150 412.5 69.7
vertex 100 362.5 52.7
vertex 150 362.5 56.4
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 150 412.5 69.7
vertex 150 362.5 56.4
vertex 200 412.5 83.6
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 200 412.5 83.6
vertex 150 362.5 56.4
vertex 200 362.5 64.5
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 200 412.5 83.6
vertex 200 362.5 64.5
vertex 250 412.5 97.7
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 250 412.5 97.7
vertex 200 362.5 64.5
vertex 250 362.5 81.3
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 250 412.5 97.7
vertex 250 362.5 81.3
vertex 300 412.5 120.4
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 300 412.5 120.4
vertex 250 362.5 81.3
vertex 300 362.5 96.2
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 300 412.5 120.4
vertex 300 362.5 96.2
vertex 350 412.5 133.8
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 350 412.5 133.8
vertex 300 362.5 96.2
vertex 350 362.5 112.8
endloop
endfacet
facet normal -0.5 -0.3 0.8
outer loop
vertex 350 412.5 133.8
vertex 350 362.5 112.8
vertex 400 412.5 163.9
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 400 412.5 163.9
vertex 350 362.5 112.8
vertex 400 362.5 134.9
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 400 412.5 163.9
vertex 400 362.5 134.9
vertex 450 412.5 197.1
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 450 412.5 197.1
vertex 400 362.5 134.9
vertex 450 362.5 155.9
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 450 412.5 197.1
vertex 450 362.5 155.9
vertex 500 412.5 201.8
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 500 412.5 201.8
vertex 450 362.5 155.9
vertex 500 362.5 176.9
endloop
endfacet
facet normal -0.5 -0.4 0.8
outer loop
vertex 500 412.5 201.8
vertex 500 362.5 176.9
vertex 550 412.5 236.4
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 550 412.5 236.4
vertex 500 362.5 176.9
vertex 550 362.5 201.9
endloop
endfacet
facet normal -0.5 -0.5 0.7
outer loop
vertex 550 412.5 236.4
vertex 550 362.5 201.9
vertex 600 412.5 270.1
endloop
endfacet
facet normal -0.1 -0.8 0.6
outer loop
vertex 600 412.5 270.1
vertex 550 362.5 201.9
vertex 600 362.5 209
endloop
endfacet
facet normal -0.2 -0.8 0.6
outer loop
vertex 600 412.5 270.1
vertex 600 362.5 209
vertex 650 412.5 285.2
endloop
endfacet
facet normal -0.3 -0.7 0.7
outer loop
vertex 650 412.5 285.2
vertex 600 362.5 209
vertex 650 362.5 234.2
endloop
endfacet
facet normal 0 -0.7 0.7
outer loop
vertex 650 412.5 285.2
vertex 650 362.5 234.2
vertex 700 412.5 286
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 700 412.5 286
vertex 650 362.5 234.2
vertex 700 362.5 245.5
endloop
endfacet
facet normal -0.4 -0.6 0.7
outer loop
vertex 700 412.5 286
vertex 700 362.5 245.5
vertex 750 412.5 311
endloop
endfacet
facet normal -0.3 -0.6 0.7
outer loop
vertex 750 412.5 311
vertex 700 362.5 245.5
vertex 750 362.5 269.6
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 750 412.5 311
vertex 750 362.5 269.6
vertex 800 412.5 314.3
endloop
endfacet
facet normal -0.3 -0.4 0.8
outer loop
vertex 800 412.5 314.3
vertex 750 362.5 269.6
vertex 800 362.5 290.1
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -700 362.5 86.8
vertex -700 312.5 78.7
vertex -650 362.5 75.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -650 362.5 75.8
vertex -700 312.5 78.7
vertex -650 312.5 70.6
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -650 362.5 75.8
vertex -650 312.5 70.6
vertex -600 362.5 80.7
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -600 362.5 80.7
vertex -650 312.5 70.6
vertex -600 312.5 67.1
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex -600 362.5 80.7
vertex -600 312.5 67.1
vertex -550 362.5 85.9
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex -550 362.5 85.9
vertex -600 312.5 67.1
vertex -550 312.5 70.6
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -550 362.5 85.9
vertex -550 312.5 70.6
vertex -500 362.5 87
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -500 362.5 87
vertex -550 312.5 70.6
vertex -500 312.5 71
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -500 362.5 87
vertex -500 312.5 71
vertex -450 362.5 77.7
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -450 362.5 77.7
vertex -500 312.5 71
vertex -450 312.5 69.4
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -450 362.5 77.7
vertex -450 312.5 69.4
vertex -400 362.5 70.4
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -400 362.5 70.4
vertex -450 312.5 69.4
vertex -400 312.5 60
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -400 362.5 70.4
vertex -400 312.5 60
vertex -350 362.5 62.8
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -350 362.5 62.8
vertex -400 312.5 60
vertex -350 312.5 49.2
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -350 362.5 62.8
vertex -350 312.5 49.2
vertex -300 362.5 59.7
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -300 362.5 59.7
vertex -350 312.5 49.2
vertex -300 312.5 40.4
endloop
endfacet
facet normal 0.2 -0.4 0.9
outer loop
vertex -300 362.5 59.7
vertex -300 312.5 40.4
vertex -250 362.5 51.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex -250 362.5 51.5
vertex -300 312.5 40.4
vertex -250 312.5 38.4
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -250 362.5 51.5
vertex -250 312.5 38.4
vertex -200 362.5 42.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -200 362.5 42.3
vertex -250 312.5 38.4
vertex -200 312.5 41.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -200 362.5 42.3
vertex -200 312.5 41.9
vertex -150 362.5 34.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -150 362.5 34.8
vertex -200 312.5 41.9
vertex -150 312.5 38.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -150 362.5 34.8
vertex -150 312.5 38.3
vertex -100 362.5 36.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 362.5 36.6
vertex -150 312.5 38.3
vertex -100 312.5 35.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 362.5 36.6
vertex -100 312.5 35.8
vertex -50 362.5 36.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -50 362.5 36.4
vertex -100 312.5 35.8
vertex -50 312.5 30.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -50 362.5 36.4
vertex -50 312.5 30.9
vertex 0 362.5 40.1
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 0 362.5 40.1
vertex -50 312.5 30.9
vertex 0 312.5 27.9
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 0 362.5 40.1
vertex 0 312.5 27.9
vertex 50 362.5 45.1
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 50 362.5 45.1
vertex 0 312.5 27.9
vertex 50 312.5 32.8
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 50 362.5 45.1
vertex 50 312.5 32.8
vertex 100 362.5 52.7
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 100 362.5 52.7
vertex 50 312.5 32.8
vertex 100 312.5 44.2
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 100 362.5 52.7
vertex 100 312.5 44.2
vertex 150 362.5 56.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 150 362.5 56.4
vertex 100 312.5 44.2
vertex 150 312.5 45.4
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 150 362.5 56.4
vertex 150 312.5 45.4
vertex 200 362.5 64.5
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 200 362.5 64.5
vertex 150 312.5 45.4
vertex 200 312.5 53.6
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 200 362.5 64.5
vertex 200 312.5 53.6
vertex 250 362.5 81.3
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 250 362.5 81.3
vertex 200 312.5 53.6
vertex 250 312.5 62.8
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 250 362.5 81.3
vertex 250 312.5 62.8
vertex 300 362.5 96.2
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 300 362.5 96.2
vertex 250 312.5 62.8
vertex 300 312.5 72.6
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 300 362.5 96.2
vertex 300 312.5 72.6
vertex 350 362.5 112.8
endloop
endfacet
facet normal -0.2 -0.5 0.9
outer loop
vertex 350 362.5 112.8
vertex 300 312.5 72.6
vertex 350 312.5 86.4
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 350 362.5 112.8
vertex 350 312.5 86.4
vertex 400 362.5 134.9
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 400 362.5 134.9
vertex 350 312.5 86.4
vertex 400 312.5 105.6
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 400 362.5 134.9
vertex 400 312.5 105.6
vertex 450 362.5 155.9
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 450 362.5 155.9
vertex 400 312.5 105.6
vertex 450 312.5 130.8
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 450 362.5 155.9
vertex 450 312.5 130.8
vertex 500 362.5 176.9
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 500 362.5 176.9
vertex 450 312.5 130.8
vertex 500 312.5 148.3
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 500 362.5 176.9
vertex 500 312.5 148.3
vertex 550 362.5 201.9
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 550 362.5 201.9
vertex 500 312.5 148.3
vertex 550 312.5 172.7
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex 550 362.5 201.9
vertex 550 312.5 172.7
vertex 600 362.5 209
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 600 362.5 209
vertex 550 312.5 172.7
vertex 600 312.5 184.8
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 600 362.5 209
vertex 600 312.5 184.8
vertex 650 362.5 234.2
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 650 362.5 234.2
vertex 600 312.5 184.8
vertex 650 312.5 191.8
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 650 362.5 234.2
vertex 650 312.5 191.8
vertex 700 362.5 245.5
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 700 362.5 245.5
vertex 650 312.5 191.8
vertex 700 312.5 215.3
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 700 362.5 245.5
vertex 700 312.5 215.3
vertex 750 362.5 269.6
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 750 362.5 269.6
vertex 700 312.5 215.3
vertex 750 312.5 235.4
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 750 362.5 269.6
vertex 750 312.5 235.4
vertex 800 362.5 290.1
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 800 362.5 290.1
vertex 750 312.5 235.4
vertex 800 312.5 250.2
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -700 312.5 78.7
vertex -700 262.5 105.3
vertex -650 312.5 70.6
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -650 312.5 70.6
vertex -700 262.5 105.3
vertex -650 262.5 87
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -650 312.5 70.6
vertex -650 262.5 87
vertex -600 312.5 67.1
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -600 312.5 67.1
vertex -650 262.5 87
vertex -600 262.5 81
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex -600 312.5 67.1
vertex -600 262.5 81
vertex -550 312.5 70.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -550 312.5 70.6
vertex -600 262.5 81
vertex -550 262.5 76.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -550 312.5 70.6
vertex -550 262.5 76.5
vertex -500 312.5 71
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -500 312.5 71
vertex -550 262.5 76.5
vertex -500 262.5 69.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -500 312.5 71
vertex -500 262.5 69.4
vertex -450 312.5 69.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -450 312.5 69.4
vertex -500 262.5 69.4
vertex -450 262.5 65.6
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -450 312.5 69.4
vertex -450 262.5 65.6
vertex -400 312.5 60
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -400 312.5 60
vertex -450 262.5 65.6
vertex -400 262.5 57.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -400 312.5 60
vertex -400 262.5 57.4
vertex -350 312.5 49.2
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -350 312.5 49.2
vertex -400 262.5 57.4
vertex -350 262.5 44.1
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -350 312.5 49.2
vertex -350 262.5 44.1
vertex -300 312.5 40.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -300 312.5 40.4
vertex -350 262.5 44.1
vertex -300 262.5 32.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -300 312.5 40.4
vertex -300 262.5 32.8
vertex -250 312.5 38.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -250 312.5 38.4
vertex -300 262.5 32.8
vertex -250 262.5 31.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -250 312.5 38.4
vertex -250 262.5 31.8
vertex -200 312.5 41.9
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -200 312.5 41.9
vertex -250 262.5 31.8
vertex -200 262.5 35.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -200 312.5 41.9
vertex -200 262.5 35.5
vertex -150 312.5 38.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 312.5 38.3
vertex -200 262.5 35.5
vertex -150 262.5 36.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 312.5 38.3
vertex -150 262.5 36.4
vertex -100 312.5 35.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 312.5 35.8
vertex -150 262.5 36.4
vertex -100 262.5 36.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -100 312.5 35.8
vertex -100 262.5 36.4
vertex -50 312.5 30.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -50 312.5 30.9
vertex -100 262.5 36.4
vertex -50 262.5 33.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -50 312.5 30.9
vertex -50 262.5 33.2
vertex 0 312.5 27.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 0 312.5 27.9
vertex -50 262.5 33.2
vertex 0 262.5 33.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 0 312.5 27.9
vertex 0 262.5 33.3
vertex 50 312.5 32.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 50 312.5 32.8
vertex 0 262.5 33.3
vertex 50 262.5 40.2
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 50 312.5 32.8
vertex 50 262.5 40.2
vertex 100 312.5 44.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 100 312.5 44.2
vertex 50 262.5 40.2
vertex 100 262.5 46.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 312.5 44.2
vertex 100 262.5 46.4
vertex 150 312.5 45.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 150 312.5 45.4
vertex 100 262.5 46.4
vertex 150 262.5 43.8
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 150 312.5 45.4
vertex 150 262.5 43.8
vertex 200 312.5 53.6
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 200 312.5 53.6
vertex 150 262.5 43.8
vertex 200 262.5 45.5
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 200 312.5 53.6
vertex 200 262.5 45.5
vertex 250 312.5 62.8
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 250 312.5 62.8
vertex 200 262.5 45.5
vertex 250 262.5 51.2
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 250 312.5 62.8
vertex 250 262.5 51.2
vertex 300 312.5 72.6
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 300 312.5 72.6
vertex 250 262.5 51.2
vertex 300 262.5 54.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 300 312.5 72.6
vertex 300 262.5 54.9
vertex 350 312.5 86.4
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 350 312.5 86.4
vertex 300 262.5 54.9
vertex 350 262.5 70.8
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 350 312.5 86.4
vertex 350 262.5 70.8
vertex 400 312.5 105.6
endloop
endfacet
facet normal -0.2 -0.5 0.9
outer loop
vertex 400 312.5 105.6
vertex 350 262.5 70.8
vertex 400 262.5 79.4
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 400 312.5 105.6
vertex 400 262.5 79.4
vertex 450 312.5 130.8
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 450 312.5 130.8
vertex 400 262.5 79.4
vertex 450 262.5 101.9
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 450 312.5 130.8
vertex 450 262.5 101.9
vertex 500 312.5 148.3
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 500 312.5 148.3
vertex 450 262.5 101.9
vertex 500 262.5 117.2
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 500 312.5 148.3
vertex 500 262.5 117.2
vertex 550 312.5 172.7
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 550 312.5 172.7
vertex 500 262.5 117.2
vertex 550 262.5 128.2
endloop
endfacet
facet normal -0.2 -0.7 0.7
outer loop
vertex 550 312.5 172.7
vertex 550 262.5 128.2
vertex 600 312.5 184.8
endloop
endfacet
facet normal -0.3 -0.6 0.8
outer loop
vertex 600 312.5 184.8
vertex 550 262.5 128.2
vertex 600 262.5 148.4
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 600 312.5 184.8
vertex 600 262.5 148.4
vertex 650 312.5 191.8
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 650 312.5 191.8
vertex 600 262.5 148.4
vertex 650 262.5 157.4
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 650 312.5 191.8
vertex 650 262.5 157.4
vertex 700 312.5 215.3
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 700 312.5 215.3
vertex 650 262.5 157.4
vertex 700 262.5 181.7
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 700 312.5 215.3
vertex 700 262.5 181.7
vertex 750 312.5 235.4
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 750 312.5 235.4
vertex 700 262.5 181.7
vertex 750 262.5 200.5
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 750 312.5 235.4
vertex 750 262.5 200.5
vertex 800 312.5 250.2
endloop
endfacet
facet normal -0.2 -0.6 0.8
outer loop
vertex 800 312.5 250.2
vertex 750 262.5 200.5
vertex 800 262.5 213
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -700 262.5 105.3
vertex -700 212.5 111.9
vertex -650 262.5 87
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -650 262.5 87
vertex -700 212.5 111.9
vertex -650 212.5 101.9
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -650 262.5 87
vertex -650 212.5 101.9
vertex -600 262.5 81
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -600 262.5 81
vertex -650 212.5 101.9
vertex -600 212.5 88.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -600 262.5 81
vertex -600 212.5 88.4
vertex -550 262.5 76.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -550 262.5 76.5
vertex -600 212.5 88.4
vertex -550 212.5 79.5
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -550 262.5 76.5
vertex -550 212.5 79.5
vertex -500 262.5 69.4
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -500 262.5 69.4
vertex -550 212.5 79.5
vertex -500 212.5 65.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -500 262.5 69.4
vertex -500 212.5 65.3
vertex -450 262.5 65.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -450 262.5 65.6
vertex -500 212.5 65.3
vertex -450 212.5 59.3
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -450 262.5 65.6
vertex -450 212.5 59.3
vertex -400 262.5 57.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -400 262.5 57.4
vertex -450 212.5 59.3
vertex -400 212.5 53.1
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -400 262.5 57.4
vertex -400 212.5 53.1
vertex -350 262.5 44.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -350 262.5 44.1
vertex -400 212.5 53.1
vertex -350 212.5 42.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -350 262.5 44.1
vertex -350 212.5 42.2
vertex -300 262.5 32.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -300 262.5 32.8
vertex -350 212.5 42.2
vertex -300 212.5 37.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -300 262.5 32.8
vertex -300 212.5 37.3
vertex -250 262.5 31.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -250 262.5 31.8
vertex -300 212.5 37.3
vertex -250 212.5 34.4
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 262.5 31.8
vertex -250 212.5 34.4
vertex -200 262.5 35.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 262.5 35.5
vertex -250 212.5 34.4
vertex -200 212.5 38.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -200 262.5 35.5
vertex -200 212.5 38.1
vertex -150 262.5 36.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -150 262.5 36.4
vertex -200 212.5 38.1
vertex -150 212.5 44.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -150 262.5 36.4
vertex -150 212.5 44.7
vertex -100 262.5 36.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -100 262.5 36.4
vertex -150 212.5 44.7
vertex -100 212.5 46.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -100 262.5 36.4
vertex -100 212.5 46.6
vertex -50 262.5 33.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -50 262.5 33.2
vertex -100 212.5 46.6
vertex -50 212.5 41
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -50 262.5 33.2
vertex -50 212.5 41
vertex 0 262.5 33.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 0 262.5 33.3
vertex -50 212.5 41
vertex 0 212.5 36.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 0 262.5 33.3
vertex 0 212.5 36.8
vertex 50 262.5 40.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 50 262.5 40.2
vertex 0 212.5 36.8
vertex 50 212.5 42.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 50 262.5 40.2
vertex 50 212.5 42.7
vertex 100 262.5 46.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 100 262.5 46.4
vertex 50 212.5 42.7
vertex 100 212.5 47.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 100 262.5 46.4
vertex 100 212.5 47.5
vertex 150 262.5 43.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 150 262.5 43.8
vertex 100 212.5 47.5
vertex 150 212.5 43.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 262.5 43.8
vertex 150 212.5 43.3
vertex 200 262.5 45.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 200 262.5 45.5
vertex 150 212.5 43.3
vertex 200 212.5 45.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 200 262.5 45.5
vertex 200 212.5 45.4
vertex 250 262.5 51.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 250 262.5 51.2
vertex 200 212.5 45.4
vertex 250 212.5 51
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 250 262.5 51.2
vertex 250 212.5 51
vertex 300 262.5 54.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 300 262.5 54.9
vertex 250 212.5 51
vertex 300 212.5 49.8
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 300 262.5 54.9
vertex 300 212.5 49.8
vertex 350 262.5 70.8
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex 350 262.5 70.8
vertex 300 212.5 49.8
vertex 350 212.5 56.1
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 350 262.5 70.8
vertex 350 212.5 56.1
vertex 400 262.5 79.4
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 400 262.5 79.4
vertex 350 212.5 56.1
vertex 400 212.5 66.4
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 400 262.5 79.4
vertex 400 212.5 66.4
vertex 450 262.5 101.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 450 262.5 101.9
vertex 400 212.5 66.4
vertex 450 212.5 83.2
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 450 262.5 101.9
vertex 450 212.5 83.2
vertex 500 262.5 117.2
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 500 262.5 117.2
vertex 450 212.5 83.2
vertex 500 212.5 101.8
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 500 262.5 117.2
vertex 500 212.5 101.8
vertex 550 262.5 128.2
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 550 262.5 128.2
vertex 500 212.5 101.8
vertex 550 212.5 109
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 550 262.5 128.2
vertex 550 212.5 109
vertex 600 262.5 148.4
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 600 262.5 148.4
vertex 550 212.5 109
vertex 600 212.5 123.4
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 600 262.5 148.4
vertex 600 212.5 123.4
vertex 650 262.5 157.4
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 650 262.5 157.4
vertex 600 212.5 123.4
vertex 650 212.5 144.5
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 650 262.5 157.4
vertex 650 212.5 144.5
vertex 700 262.5 181.7
endloop
endfacet
facet normal -0.1 -0.5 0.8
outer loop
vertex 700 262.5 181.7
vertex 650 212.5 144.5
vertex 700 212.5 149.6
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 700 262.5 181.7
vertex 700 212.5 149.6
vertex 750 262.5 200.5
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 750 262.5 200.5
vertex 700 212.5 149.6
vertex 750 212.5 167.9
endloop
endfacet
facet normal -0.2 -0.5 0.8
outer loop
vertex 750 262.5 200.5
vertex 750 212.5 167.9
vertex 800 262.5 213
endloop
endfacet
facet normal -0.1 -0.6 0.8
outer loop
vertex 800 262.5 213
vertex 750 212.5 167.9
vertex 800 212.5 174.7
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -700 212.5 111.9
vertex -700 162.5 108.3
vertex -650 212.5 101.9
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -650 212.5 101.9
vertex -700 162.5 108.3
vertex -650 162.5 97.3
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -650 212.5 101.9
vertex -650 162.5 97.3
vertex -600 212.5 88.4
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -600 212.5 88.4
vertex -650 162.5 97.3
vertex -600 162.5 79.1
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -600 212.5 88.4
vertex -600 162.5 79.1
vertex -550 212.5 79.5
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -550 212.5 79.5
vertex -600 162.5 79.1
vertex -550 162.5 62.9
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -550 212.5 79.5
vertex -550 162.5 62.9
vertex -500 212.5 65.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -500 212.5 65.3
vertex -550 162.5 62.9
vertex -500 162.5 58.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -500 212.5 65.3
vertex -500 162.5 58.4
vertex -450 212.5 59.3
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -450 212.5 59.3
vertex -500 162.5 58.4
vertex -450 162.5 49.8
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -450 212.5 59.3
vertex -450 162.5 49.8
vertex -400 212.5 53.1
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -400 212.5 53.1
vertex -450 162.5 49.8
vertex -400 162.5 45.6
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -400 212.5 53.1
vertex -400 162.5 45.6
vertex -350 212.5 42.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -350 212.5 42.2
vertex -400 162.5 45.6
vertex -350 162.5 40.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -350 212.5 42.2
vertex -350 162.5 40.9
vertex -300 212.5 37.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -300 212.5 37.3
vertex -350 162.5 40.9
vertex -300 162.5 37.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -300 212.5 37.3
vertex -300 162.5 37.4
vertex -250 212.5 34.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -250 212.5 34.4
vertex -300 162.5 37.4
vertex -250 162.5 36.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 212.5 34.4
vertex -250 162.5 36.9
vertex -200 212.5 38.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 212.5 38.1
vertex -250 162.5 36.9
vertex -200 162.5 42.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 212.5 38.1
vertex -200 162.5 42.3
vertex -150 212.5 44.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -150 212.5 44.7
vertex -200 162.5 42.3
vertex -150 162.5 46.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 212.5 44.7
vertex -150 162.5 46.3
vertex -100 212.5 46.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 212.5 46.6
vertex -150 162.5 46.3
vertex -100 162.5 45.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -100 212.5 46.6
vertex -100 162.5 45.4
vertex -50 212.5 41
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -50 212.5 41
vertex -100 162.5 45.4
vertex -50 162.5 37.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -50 212.5 41
vertex -50 162.5 37.6
vertex 0 212.5 36.8
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex 0 212.5 36.8
vertex -50 162.5 37.6
vertex 0 162.5 18.9
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 0 212.5 36.8
vertex 0 162.5 18.9
vertex 50 212.5 42.7
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 50 212.5 42.7
vertex 0 162.5 18.9
vertex 50 162.5 19.8
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 50 212.5 42.7
vertex 50 162.5 19.8
vertex 100 212.5 47.5
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 100 212.5 47.5
vertex 50 162.5 19.8
vertex 100 162.5 22.5
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 100 212.5 47.5
vertex 100 162.5 22.5
vertex 150 212.5 43.3
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 150 212.5 43.3
vertex 100 162.5 22.5
vertex 150 162.5 34.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 150 212.5 43.3
vertex 150 162.5 34.9
vertex 200 212.5 45.4
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 200 212.5 45.4
vertex 150 162.5 34.9
vertex 200 162.5 57.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 200 212.5 45.4
vertex 200 162.5 57.4
vertex 250 212.5 51
endloop
endfacet
facet normal -0.5 0.6 0.6
outer loop
vertex 250 212.5 51
vertex 200 162.5 57.4
vertex 250 162.5 95.6
endloop
endfacet
facet normal 0 0.7 0.7
outer loop
vertex 250 212.5 51
vertex 250 162.5 95.6
vertex 300 212.5 49.8
endloop
endfacet
facet normal 0.4 0.3 0.8
outer loop
vertex 300 212.5 49.8
vertex 250 162.5 95.6
vertex 300 162.5 69.5
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 300 212.5 49.8
vertex 300 162.5 69.5
vertex 350 212.5 56.1
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex 350 212.5 56.1
vertex 300 162.5 69.5
vertex 350 162.5 52.9
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 350 212.5 56.1
vertex 350 162.5 52.9
vertex 400 212.5 66.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 400 212.5 66.4
vertex 350 162.5 52.9
vertex 400 162.5 58.9
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 400 212.5 66.4
vertex 400 162.5 58.9
vertex 450 212.5 83.2
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 450 212.5 83.2
vertex 400 162.5 58.9
vertex 450 162.5 68.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 450 212.5 83.2
vertex 450 162.5 68.9
vertex 500 212.5 101.8
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 500 212.5 101.8
vertex 450 162.5 68.9
vertex 500 162.5 84.8
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 500 212.5 101.8
vertex 500 162.5 84.8
vertex 550 212.5 109
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 550 212.5 109
vertex 500 162.5 84.8
vertex 550 162.5 89.4
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 550 212.5 109
vertex 550 162.5 89.4
vertex 600 212.5 123.4
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 600 212.5 123.4
vertex 550 162.5 89.4
vertex 600 162.5 107.7
endloop
endfacet
facet normal -0.4 -0.3 0.9
outer loop
vertex 600 212.5 123.4
vertex 600 162.5 107.7
vertex 650 212.5 144.5
endloop
endfacet
facet normal -0.3 -0.4 0.9
outer loop
vertex 650 212.5 144.5
vertex 600 162.5 107.7
vertex 650 162.5 124.3
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 650 212.5 144.5
vertex 650 162.5 124.3
vertex 700 212.5 149.6
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 700 212.5 149.6
vertex 650 162.5 124.3
vertex 700 162.5 135.3
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 700 212.5 149.6
vertex 700 162.5 135.3
vertex 750 212.5 167.9
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 750 212.5 167.9
vertex 700 162.5 135.3
vertex 750 162.5 145.5
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 750 212.5 167.9
vertex 750 162.5 145.5
vertex 800 212.5 174.7
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex 800 212.5 174.7
vertex 750 162.5 145.5
vertex 800 162.5 144.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -700 162.5 108.3
vertex -700 112.5 109.2
vertex -650 162.5 97.3
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -650 162.5 97.3
vertex -700 112.5 109.2
vertex -650 112.5 97.9
endloop
endfacet
facet normal 0.3 0 0.9
outer loop
vertex -650 162.5 97.3
vertex -650 112.5 97.9
vertex -600 162.5 79.1
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -600 162.5 79.1
vertex -650 112.5 97.9
vertex -600 112.5 78.6
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -600 162.5 79.1
vertex -600 112.5 78.6
vertex -550 162.5 62.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -550 162.5 62.9
vertex -600 112.5 78.6
vertex -550 112.5 68
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -550 162.5 62.9
vertex -550 112.5 68
vertex -500 162.5 58.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -500 162.5 58.4
vertex -550 112.5 68
vertex -500 112.5 56.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -500 162.5 58.4
vertex -500 112.5 56.7
vertex -450 162.5 49.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -450 162.5 49.8
vertex -500 112.5 56.7
vertex -450 112.5 50
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -450 162.5 49.8
vertex -450 112.5 50
vertex -400 162.5 45.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 162.5 45.6
vertex -450 112.5 50
vertex -400 112.5 45.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 162.5 45.6
vertex -400 112.5 45.7
vertex -350 162.5 40.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -350 162.5 40.9
vertex -400 112.5 45.7
vertex -350 112.5 41.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -350 162.5 40.9
vertex -350 112.5 41.2
vertex -300 162.5 37.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -300 162.5 37.4
vertex -350 112.5 41.2
vertex -300 112.5 37.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -300 162.5 37.4
vertex -300 112.5 37.2
vertex -250 162.5 36.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 162.5 36.9
vertex -300 112.5 37.2
vertex -250 112.5 41.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 162.5 36.9
vertex -250 112.5 41.8
vertex -200 162.5 42.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 162.5 42.3
vertex -250 112.5 41.8
vertex -200 112.5 46.2
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 162.5 42.3
vertex -200 112.5 46.2
vertex -150 162.5 46.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 162.5 46.3
vertex -200 112.5 46.2
vertex -150 112.5 45.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 162.5 46.3
vertex -150 112.5 45.9
vertex -100 162.5 45.4
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex -100 162.5 45.4
vertex -150 112.5 45.9
vertex -100 112.5 20.3
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex -100 162.5 45.4
vertex -100 112.5 20.3
vertex -50 162.5 37.6
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -50 162.5 37.6
vertex -100 112.5 20.3
vertex -50 112.5 4
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex -50 162.5 37.6
vertex -50 112.5 4
vertex 0 162.5 18.9
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 0 162.5 18.9
vertex -50 112.5 4
vertex 0 112.5 3.4
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 0 162.5 18.9
vertex 0 112.5 3.4
vertex 50 162.5 19.8
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 50 162.5 19.8
vertex 0 112.5 3.4
vertex 50 112.5 3.9
endloop
endfacet
facet normal -0.1 -0.3 1
outer loop
vertex 50 162.5 19.8
vertex 50 112.5 3.9
vertex 100 162.5 22.5
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 100 162.5 22.5
vertex 50 112.5 3.9
vertex 100 112.5 1.8
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 100 162.5 22.5
vertex 100 112.5 1.8
vertex 150 162.5 34.9
endloop
endfacet
facet normal -0.1 -0.5 0.9
outer loop
vertex 150 162.5 34.9
vertex 100 112.5 1.8
vertex 150 112.5 4.9
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 150 162.5 34.9
vertex 150 112.5 4.9
vertex 200 162.5 57.4
endloop
endfacet
facet normal -0.4 -0.5 0.8
outer loop
vertex 200 162.5 57.4
vertex 150 112.5 4.9
vertex 200 112.5 28.5
endloop
endfacet
facet normal -0.6 -0.4 0.7
outer loop
vertex 200 162.5 57.4
vertex 200 112.5 28.5
vertex 250 162.5 95.6
endloop
endfacet
facet normal -0.8 -0.1 0.6
outer loop
vertex 250 162.5 95.6
vertex 200 112.5 28.5
vertex 250 112.5 87.1
endloop
endfacet
facet normal 0.5 -0.1 0.9
outer loop
vertex 250 162.5 95.6
vertex 250 112.5 87.1
vertex 300 162.5 69.5
endloop
endfacet
facet normal 0.4 -0.1 0.9
outer loop
vertex 300 162.5 69.5
vertex 250 112.5 87.1
vertex 300 112.5 65.9
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex 300 162.5 69.5
vertex 300 112.5 65.9
vertex 350 162.5 52.9
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex 350 162.5 52.9
vertex 300 112.5 65.9
vertex 350 112.5 52.8
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 350 162.5 52.9
vertex 350 112.5 52.8
vertex 400 162.5 58.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 400 162.5 58.9
vertex 350 112.5 52.8
vertex 400 112.5 53.7
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 400 162.5 58.9
vertex 400 112.5 53.7
vertex 450 162.5 68.9
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 450 162.5 68.9
vertex 400 112.5 53.7
vertex 450 112.5 55.1
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 450 162.5 68.9
vertex 450 112.5 55.1
vertex 500 162.5 84.8
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 500 162.5 84.8
vertex 450 112.5 55.1
vertex 500 112.5 63.7
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 500 162.5 84.8
vertex 500 112.5 63.7
vertex 550 162.5 89.4
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 550 162.5 89.4
vertex 500 112.5 63.7
vertex 550 112.5 70.6
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 550 162.5 89.4
vertex 550 112.5 70.6
vertex 600 162.5 107.7
endloop
endfacet
facet normal -0.2 -0.5 0.9
outer loop
vertex 600 162.5 107.7
vertex 550 112.5 70.6
vertex 600 112.5 79.8
endloop
endfacet
facet normal -0.3 -0.5 0.8
outer loop
vertex 600 162.5 107.7
vertex 600 112.5 79.8
vertex 650 162.5 124.3
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 650 162.5 124.3
vertex 600 112.5 79.8
vertex 650 112.5 102
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 650 162.5 124.3
vertex 650 112.5 102
vertex 700 162.5 135.3
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 700 162.5 135.3
vertex 650 112.5 102
vertex 700 112.5 110.5
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 700 162.5 135.3
vertex 700 112.5 110.5
vertex 750 162.5 145.5
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 750 162.5 145.5
vertex 700 112.5 110.5
vertex 750 112.5 120.7
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 750 162.5 145.5
vertex 750 112.5 120.7
vertex 800 162.5 144.2
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 800 162.5 144.2
vertex 750 112.5 120.7
vertex 800 112.5 120.3
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -700 112.5 109.2
vertex -700 62.5 108.9
vertex -650 112.5 97.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -650 112.5 97.9
vertex -700 62.5 108.9
vertex -650 62.5 98
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -650 112.5 97.9
vertex -650 62.5 98
vertex -600 112.5 78.6
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -600 112.5 78.6
vertex -650 62.5 98
vertex -600 62.5 82.6
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -600 112.5 78.6
vertex -600 62.5 82.6
vertex -550 112.5 68
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -550 112.5 68
vertex -600 62.5 82.6
vertex -550 62.5 76.1
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -550 112.5 68
vertex -550 62.5 76.1
vertex -500 112.5 56.7
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -500 112.5 56.7
vertex -550 62.5 76.1
vertex -500 62.5 59.5
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -500 112.5 56.7
vertex -500 62.5 59.5
vertex -450 112.5 50
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -450 112.5 50
vertex -500 62.5 59.5
vertex -450 62.5 47.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -450 112.5 50
vertex -450 62.5 47.9
vertex -400 112.5 45.7
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -400 112.5 45.7
vertex -450 62.5 47.9
vertex -400 62.5 35.5
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -400 112.5 45.7
vertex -400 62.5 35.5
vertex -350 112.5 41.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -350 112.5 41.2
vertex -400 62.5 35.5
vertex -350 62.5 30.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -350 112.5 41.2
vertex -350 62.5 30.9
vertex -300 112.5 37.2
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -300 112.5 37.2
vertex -350 62.5 30.9
vertex -300 62.5 31.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -300 112.5 37.2
vertex -300 62.5 31.8
vertex -250 112.5 41.8
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -250 112.5 41.8
vertex -300 62.5 31.8
vertex -250 62.5 39.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -250 112.5 41.8
vertex -250 62.5 39.7
vertex -200 112.5 46.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -200 112.5 46.2
vertex -250 62.5 39.7
vertex -200 62.5 45.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -200 112.5 46.2
vertex -200 62.5 45.3
vertex -150 112.5 45.9
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -150 112.5 45.9
vertex -200 62.5 45.3
vertex -150 62.5 27.3
endloop
endfacet
facet normal 0.4 -0.3 0.8
outer loop
vertex -150 112.5 45.9
vertex -150 62.5 27.3
vertex -100 112.5 20.3
endloop
endfacet
facet normal 0.4 -0.3 0.8
outer loop
vertex -100 112.5 20.3
vertex -150 62.5 27.3
vertex -100 62.5 1.8
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -100 112.5 20.3
vertex -100 62.5 1.8
vertex -50 112.5 4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -50 112.5 4
vertex -100 62.5 1.8
vertex -50 62.5 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -50 112.5 4
vertex -50 62.5 -0.1
vertex 0 112.5 3.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 0 112.5 3.4
vertex -50 62.5 -0.1
vertex 0 62.5 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 0 112.5 3.4
vertex 0 62.5 -0.1
vertex 50 112.5 3.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 50 112.5 3.9
vertex 0 62.5 -0.1
vertex 50 62.5 -0.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 50 112.5 3.9
vertex 50 62.5 -0.1
vertex 100 112.5 1.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 112.5 1.8
vertex 50 62.5 -0.1
vertex 100 62.5 -0.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 100 112.5 1.8
vertex 100 62.5 -0.1
vertex 150 112.5 4.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 150 112.5 4.9
vertex 100 62.5 -0.1
vertex 150 62.5 -0.1
endloop
endfacet
facet normal -0.4 -0.1 0.9
outer loop
vertex 150 112.5 4.9
vertex 150 62.5 -0.1
vertex 200 112.5 28.5
endloop
endfacet
facet normal 0 -0.5 0.9
outer loop
vertex 200 112.5 28.5
vertex 150 62.5 -0.1
vertex 200 62.5 0.9
endloop
endfacet
facet normal -0.7 -0.3 0.6
outer loop
vertex 200 112.5 28.5
vertex 200 62.5 0.9
vertex 250 112.5 87.1
endloop
endfacet
facet normal -0.4 -0.7 0.6
outer loop
vertex 250 112.5 87.1
vertex 200 62.5 0.9
vertex 250 62.5 34.6
endloop
endfacet
facet normal 0.3 -0.7 0.7
outer loop
vertex 250 112.5 87.1
vertex 250 62.5 34.6
vertex 300 112.5 65.9
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 300 112.5 65.9
vertex 250 62.5 34.6
vertex 300 62.5 49
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex 300 112.5 65.9
vertex 300 62.5 49
vertex 350 112.5 52.8
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 350 112.5 52.8
vertex 300 62.5 49
vertex 350 62.5 40.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 350 112.5 52.8
vertex 350 62.5 40.9
vertex 400 112.5 53.7
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 400 112.5 53.7
vertex 350 62.5 40.9
vertex 400 62.5 42.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 400 112.5 53.7
vertex 400 62.5 42.1
vertex 450 112.5 55.1
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 450 112.5 55.1
vertex 400 62.5 42.1
vertex 450 62.5 45.7
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 450 112.5 55.1
vertex 450 62.5 45.7
vertex 500 112.5 63.7
endloop
endfacet
facet normal 0 -0.3 0.9
outer loop
vertex 500 112.5 63.7
vertex 450 62.5 45.7
vertex 500 62.5 46.8
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 500 112.5 63.7
vertex 500 62.5 46.8
vertex 550 112.5 70.6
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 550 112.5 70.6
vertex 500 62.5 46.8
vertex 550 62.5 50.8
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 550 112.5 70.6
vertex 550 62.5 50.8
vertex 600 112.5 79.8
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 600 112.5 79.8
vertex 550 62.5 50.8
vertex 600 62.5 58.1
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 600 112.5 79.8
vertex 600 62.5 58.1
vertex 650 112.5 102
endloop
endfacet
facet normal -0.4 -0.4 0.8
outer loop
vertex 650 112.5 102
vertex 600 62.5 58.1
vertex 650 62.5 81.3
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 650 112.5 102
vertex 650 62.5 81.3
vertex 700 112.5 110.5
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 700 112.5 110.5
vertex 650 62.5 81.3
vertex 700 62.5 87.6
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 700 112.5 110.5
vertex 700 62.5 87.6
vertex 750 112.5 120.7
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 750 112.5 120.7
vertex 700 62.5 87.6
vertex 750 62.5 96.9
endloop
endfacet
facet normal 0 -0.4 0.9
outer loop
vertex 750 112.5 120.7
vertex 750 62.5 96.9
vertex 800 112.5 120.3
endloop
endfacet
facet normal -0.1 -0.3 0.9
outer loop
vertex 800 112.5 120.3
vertex 750 62.5 96.9
vertex 800 62.5 101.8
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -700 62.5 108.9
vertex -700 12.5 113.5
vertex -650 62.5 98
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -650 62.5 98
vertex -700 12.5 113.5
vertex -650 12.5 98.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -650 62.5 98
vertex -650 12.5 98.1
vertex -600 62.5 82.6
endloop
endfacet
facet normal 0.5 -0.2 0.9
outer loop
vertex -600 62.5 82.6
vertex -650 12.5 98.1
vertex -600 12.5 69.9
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -600 62.5 82.6
vertex -600 12.5 69.9
vertex -550 62.5 76.1
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -550 62.5 76.1
vertex -600 12.5 69.9
vertex -550 12.5 62.9
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -550 62.5 76.1
vertex -550 12.5 62.9
vertex -500 62.5 59.5
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -500 62.5 59.5
vertex -550 12.5 62.9
vertex -500 12.5 49.5
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -500 62.5 59.5
vertex -500 12.5 49.5
vertex -450 62.5 47.9
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -450 62.5 47.9
vertex -500 12.5 49.5
vertex -450 12.5 40.3
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -450 62.5 47.9
vertex -450 12.5 40.3
vertex -400 62.5 35.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 62.5 35.5
vertex -450 12.5 40.3
vertex -400 12.5 35.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 62.5 35.5
vertex -400 12.5 35.6
vertex -350 62.5 30.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -350 62.5 30.9
vertex -400 12.5 35.6
vertex -350 12.5 30.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -350 62.5 30.9
vertex -350 12.5 30.1
vertex -300 62.5 31.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -300 62.5 31.8
vertex -350 12.5 30.1
vertex -300 12.5 37.2
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -300 62.5 31.8
vertex -300 12.5 37.2
vertex -250 62.5 39.7
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -250 62.5 39.7
vertex -300 12.5 37.2
vertex -250 12.5 34.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -250 62.5 39.7
vertex -250 12.5 34.3
vertex -200 62.5 45.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -200 62.5 45.3
vertex -250 12.5 34.3
vertex -200 12.5 41.4
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -200 62.5 45.3
vertex -200 12.5 41.4
vertex -150 62.5 27.3
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -150 62.5 27.3
vertex -200 12.5 41.4
vertex -150 12.5 16.3
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -150 62.5 27.3
vertex -150 12.5 16.3
vertex -100 62.5 1.8
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -100 62.5 1.8
vertex -150 12.5 16.3
vertex -100 12.5 0.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 62.5 1.8
vertex -100 12.5 0.6
vertex -50 62.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 62.5 -0.1
vertex -100 12.5 0.6
vertex -50 12.5 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 62.5 -0.1
vertex -50 12.5 0
vertex 0 62.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 62.5 -0.1
vertex -50 12.5 0
vertex 0 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 62.5 -0.1
vertex 0 12.5 -0.1
vertex 50 62.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 62.5 -0.1
vertex 0 12.5 -0.1
vertex 50 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 62.5 -0.1
vertex 50 12.5 -0.1
vertex 100 62.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 62.5 -0.1
vertex 50 12.5 -0.1
vertex 100 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 62.5 -0.1
vertex 100 12.5 -0.1
vertex 150 62.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 62.5 -0.1
vertex 100 12.5 -0.1
vertex 150 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 62.5 -0.1
vertex 150 12.5 -0.1
vertex 200 62.5 0.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 200 62.5 0.9
vertex 150 12.5 -0.1
vertex 200 12.5 -0.1
endloop
endfacet
facet normal -0.6 0 0.8
outer loop
vertex 200 62.5 0.9
vertex 200 12.5 -0.1
vertex 250 62.5 34.6
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 250 62.5 34.6
vertex 200 12.5 -0.1
vertex 250 12.5 15.5
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 250 62.5 34.6
vertex 250 12.5 15.5
vertex 300 62.5 49
endloop
endfacet
facet normal -0.6 0 0.8
outer loop
vertex 300 62.5 49
vertex 250 12.5 15.5
vertex 300 12.5 48.5
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 300 62.5 49
vertex 300 12.5 48.5
vertex 350 62.5 40.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 350 62.5 40.9
vertex 300 12.5 48.5
vertex 350 12.5 41.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 350 62.5 40.9
vertex 350 12.5 41.5
vertex 400 62.5 42.1
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 400 62.5 42.1
vertex 350 12.5 41.5
vertex 400 12.5 32.8
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 400 62.5 42.1
vertex 400 12.5 32.8
vertex 450 62.5 45.7
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 450 62.5 45.7
vertex 400 12.5 32.8
vertex 450 12.5 32.1
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 450 62.5 45.7
vertex 450 12.5 32.1
vertex 500 62.5 46.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 500 62.5 46.8
vertex 450 12.5 32.1
vertex 500 12.5 39.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 500 62.5 46.8
vertex 500 12.5 39.4
vertex 550 62.5 50.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 550 62.5 50.8
vertex 500 12.5 39.4
vertex 550 12.5 44.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 550 62.5 50.8
vertex 550 12.5 44.3
vertex 600 62.5 58.1
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 600 62.5 58.1
vertex 550 12.5 44.3
vertex 600 12.5 44.7
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 600 62.5 58.1
vertex 600 12.5 44.7
vertex 650 62.5 81.3
endloop
endfacet
facet normal -0.2 -0.4 0.9
outer loop
vertex 650 62.5 81.3
vertex 600 12.5 44.7
vertex 650 12.5 58.8
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 650 62.5 81.3
vertex 650 12.5 58.8
vertex 700 62.5 87.6
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 700 62.5 87.6
vertex 650 12.5 58.8
vertex 700 12.5 69.1
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 700 62.5 87.6
vertex 700 12.5 69.1
vertex 750 62.5 96.9
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 750 62.5 96.9
vertex 700 12.5 69.1
vertex 750 12.5 76.9
endloop
endfacet
facet normal -0.1 -0.4 0.9
outer loop
vertex 750 62.5 96.9
vertex 750 12.5 76.9
vertex 800 62.5 101.8
endloop
endfacet
facet normal -0.2 -0.2 0.9
outer loop
vertex 800 62.5 101.8
vertex 750 12.5 76.9
vertex 800 12.5 88.6
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -700 12.5 113.5
vertex -700 -37.5 110.9
vertex -650 12.5 98.1
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -650 12.5 98.1
vertex -700 -37.5 110.9
vertex -650 -37.5 98.6
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -650 12.5 98.1
vertex -650 -37.5 98.6
vertex -600 12.5 69.9
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -600 12.5 69.9
vertex -650 -37.5 98.6
vertex -600 -37.5 78.1
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -600 12.5 69.9
vertex -600 -37.5 78.1
vertex -550 12.5 62.9
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -550 12.5 62.9
vertex -600 -37.5 78.1
vertex -550 -37.5 64.1
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -550 12.5 62.9
vertex -550 -37.5 64.1
vertex -500 12.5 49.5
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -500 12.5 49.5
vertex -550 -37.5 64.1
vertex -500 -37.5 48.4
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -500 12.5 49.5
vertex -500 -37.5 48.4
vertex -450 12.5 40.3
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -450 12.5 40.3
vertex -500 -37.5 48.4
vertex -450 -37.5 40.2
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -450 12.5 40.3
vertex -450 -37.5 40.2
vertex -400 12.5 35.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -400 12.5 35.6
vertex -450 -37.5 40.2
vertex -400 -37.5 39.5
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -400 12.5 35.6
vertex -400 -37.5 39.5
vertex -350 12.5 30.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -350 12.5 30.1
vertex -400 -37.5 39.5
vertex -350 -37.5 34.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -350 12.5 30.1
vertex -350 -37.5 34.6
vertex -300 12.5 37.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -300 12.5 37.2
vertex -350 -37.5 34.6
vertex -300 -37.5 36.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -300 12.5 37.2
vertex -300 -37.5 36.5
vertex -250 12.5 34.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 12.5 34.3
vertex -300 -37.5 36.5
vertex -250 -37.5 39.2
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 12.5 34.3
vertex -250 -37.5 39.2
vertex -200 12.5 41.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -200 12.5 41.4
vertex -250 -37.5 39.2
vertex -200 -37.5 39.4
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -200 12.5 41.4
vertex -200 -37.5 39.4
vertex -150 12.5 16.3
endloop
endfacet
facet normal 0.5 -0.1 0.9
outer loop
vertex -150 12.5 16.3
vertex -200 -37.5 39.4
vertex -150 -37.5 11.2
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex -150 12.5 16.3
vertex -150 -37.5 11.2
vertex -100 12.5 0.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -100 12.5 0.6
vertex -150 -37.5 11.2
vertex -100 -37.5 0.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 12.5 0.6
vertex -100 -37.5 0.9
vertex -50 12.5 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 12.5 0
vertex -100 -37.5 0.9
vertex -50 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 12.5 0
vertex -50 -37.5 -0.1
vertex 0 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 12.5 -0.1
vertex -50 -37.5 -0.1
vertex 0 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 12.5 -0.1
vertex 0 -37.5 -0.1
vertex 50 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 12.5 -0.1
vertex 0 -37.5 -0.1
vertex 50 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 12.5 -0.1
vertex 50 -37.5 -0.1
vertex 100 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 12.5 -0.1
vertex 50 -37.5 -0.1
vertex 100 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 12.5 -0.1
vertex 100 -37.5 -0.1
vertex 150 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 12.5 -0.1
vertex 100 -37.5 -0.1
vertex 150 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 12.5 -0.1
vertex 150 -37.5 -0.1
vertex 200 12.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 200 12.5 -0.1
vertex 150 -37.5 -0.1
vertex 200 -37.5 -0.1
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 200 12.5 -0.1
vertex 200 -37.5 -0.1
vertex 250 12.5 15.5
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 250 12.5 15.5
vertex 200 -37.5 -0.1
vertex 250 -37.5 9.2
endloop
endfacet
facet normal -0.5 -0.1 0.8
outer loop
vertex 250 12.5 15.5
vertex 250 -37.5 9.2
vertex 300 12.5 48.5
endloop
endfacet
facet normal -0.6 0 0.8
outer loop
vertex 300 12.5 48.5
vertex 250 -37.5 9.2
vertex 300 -37.5 46.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 300 12.5 48.5
vertex 300 -37.5 46.1
vertex 350 12.5 41.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 350 12.5 41.5
vertex 300 -37.5 46.1
vertex 350 -37.5 41.7
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 350 12.5 41.5
vertex 350 -37.5 41.7
vertex 400 12.5 32.8
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 400 12.5 32.8
vertex 350 -37.5 41.7
vertex 400 -37.5 33.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 400 12.5 32.8
vertex 400 -37.5 33.3
vertex 450 12.5 32.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 450 12.5 32.1
vertex 400 -37.5 33.3
vertex 450 -37.5 32.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 450 12.5 32.1
vertex 450 -37.5 32.4
vertex 500 12.5 39.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 500 12.5 39.4
vertex 450 -37.5 32.4
vertex 500 -37.5 36
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 500 12.5 39.4
vertex 500 -37.5 36
vertex 550 12.5 44.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 550 12.5 44.3
vertex 500 -37.5 36
vertex 550 -37.5 43
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 550 12.5 44.3
vertex 550 -37.5 43
vertex 600 12.5 44.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 600 12.5 44.7
vertex 550 -37.5 43
vertex 600 -37.5 48.9
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 600 12.5 44.7
vertex 600 -37.5 48.9
vertex 650 12.5 58.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 650 12.5 58.8
vertex 600 -37.5 48.9
vertex 650 -37.5 54
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 650 12.5 58.8
vertex 650 -37.5 54
vertex 700 12.5 69.1
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 700 12.5 69.1
vertex 650 -37.5 54
vertex 700 -37.5 63.5
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 700 12.5 69.1
vertex 700 -37.5 63.5
vertex 750 12.5 76.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 750 12.5 76.9
vertex 700 -37.5 63.5
vertex 750 -37.5 74.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 750 12.5 76.9
vertex 750 -37.5 74.9
vertex 800 12.5 88.6
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 800 12.5 88.6
vertex 750 -37.5 74.9
vertex 800 -37.5 84.4
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -700 -37.5 110.9
vertex -700 -87.5 117.3
vertex -650 -37.5 98.6
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -650 -37.5 98.6
vertex -700 -87.5 117.3
vertex -650 -87.5 96
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -650 -37.5 98.6
vertex -650 -87.5 96
vertex -600 -37.5 78.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -600 -37.5 78.1
vertex -650 -87.5 96
vertex -600 -87.5 83.7
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -600 -37.5 78.1
vertex -600 -87.5 83.7
vertex -550 -37.5 64.1
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -550 -37.5 64.1
vertex -600 -87.5 83.7
vertex -550 -87.5 63.3
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -550 -37.5 64.1
vertex -550 -87.5 63.3
vertex -500 -37.5 48.4
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -500 -37.5 48.4
vertex -550 -87.5 63.3
vertex -500 -87.5 52.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -500 -37.5 48.4
vertex -500 -87.5 52.5
vertex -450 -37.5 40.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -450 -37.5 40.2
vertex -500 -87.5 52.5
vertex -450 -87.5 45
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -450 -37.5 40.2
vertex -450 -87.5 45
vertex -400 -37.5 39.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 -37.5 39.5
vertex -450 -87.5 45
vertex -400 -87.5 39.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 -37.5 39.5
vertex -400 -87.5 39.6
vertex -350 -37.5 34.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -350 -37.5 34.6
vertex -400 -87.5 39.6
vertex -350 -87.5 38.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -350 -37.5 34.6
vertex -350 -87.5 38.4
vertex -300 -37.5 36.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -300 -37.5 36.5
vertex -350 -87.5 38.4
vertex -300 -87.5 39.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -300 -37.5 36.5
vertex -300 -87.5 39.3
vertex -250 -37.5 39.2
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 -37.5 39.2
vertex -300 -87.5 39.3
vertex -250 -87.5 44.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -250 -37.5 39.2
vertex -250 -87.5 44.9
vertex -200 -37.5 39.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -200 -37.5 39.4
vertex -250 -87.5 44.9
vertex -200 -87.5 46
endloop
endfacet
facet normal 0.5 0.1 0.9
outer loop
vertex -200 -37.5 39.4
vertex -200 -87.5 46
vertex -150 -37.5 11.2
endloop
endfacet
facet normal 0.5 0.1 0.9
outer loop
vertex -150 -37.5 11.2
vertex -200 -87.5 46
vertex -150 -87.5 16.3
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -150 -37.5 11.2
vertex -150 -87.5 16.3
vertex -100 -37.5 0.9
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -100 -37.5 0.9
vertex -150 -87.5 16.3
vertex -100 -87.5 0.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 -37.5 0.9
vertex -100 -87.5 0.6
vertex -50 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 -37.5 -0.1
vertex -100 -87.5 0.6
vertex -50 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 -37.5 -0.1
vertex -50 -87.5 -0.1
vertex 0 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -37.5 -0.1
vertex -50 -87.5 -0.1
vertex 0 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -37.5 -0.1
vertex 0 -87.5 -0.1
vertex 50 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -37.5 -0.1
vertex 0 -87.5 -0.1
vertex 50 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -37.5 -0.1
vertex 50 -87.5 -0.1
vertex 100 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -37.5 -0.1
vertex 50 -87.5 -0.1
vertex 100 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -37.5 -0.1
vertex 100 -87.5 -0.1
vertex 150 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -37.5 -0.1
vertex 100 -87.5 -0.1
vertex 150 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -37.5 -0.1
vertex 150 -87.5 -0.1
vertex 200 -37.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 200 -37.5 -0.1
vertex 150 -87.5 -0.1
vertex 200 -87.5 -0.1
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 200 -37.5 -0.1
vertex 200 -87.5 -0.1
vertex 250 -37.5 9.2
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 250 -37.5 9.2
vertex 200 -87.5 -0.1
vertex 250 -87.5 16
endloop
endfacet
facet normal -0.6 0.1 0.8
outer loop
vertex 250 -37.5 9.2
vertex 250 -87.5 16
vertex 300 -37.5 46.1
endloop
endfacet
facet normal -0.5 0 0.9
outer loop
vertex 300 -37.5 46.1
vertex 250 -87.5 16
vertex 300 -87.5 46
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 300 -37.5 46.1
vertex 300 -87.5 46
vertex 350 -37.5 41.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 350 -37.5 41.7
vertex 300 -87.5 46
vertex 350 -87.5 39.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 350 -37.5 41.7
vertex 350 -87.5 39.6
vertex 400 -37.5 33.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -37.5 33.3
vertex 350 -87.5 39.6
vertex 400 -87.5 38.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -37.5 33.3
vertex 400 -87.5 38.4
vertex 450 -37.5 32.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 450 -37.5 32.4
vertex 400 -87.5 38.4
vertex 450 -87.5 36.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 450 -37.5 32.4
vertex 450 -87.5 36.5
vertex 500 -37.5 36
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 500 -37.5 36
vertex 450 -87.5 36.5
vertex 500 -87.5 39
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 500 -37.5 36
vertex 500 -87.5 39
vertex 550 -37.5 43
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 550 -37.5 43
vertex 500 -87.5 39
vertex 550 -87.5 48.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 550 -37.5 43
vertex 550 -87.5 48.6
vertex 600 -37.5 48.9
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 600 -37.5 48.9
vertex 550 -87.5 48.6
vertex 600 -87.5 52.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 600 -37.5 48.9
vertex 600 -87.5 52.5
vertex 650 -37.5 54
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 650 -37.5 54
vertex 600 -87.5 52.5
vertex 650 -87.5 62
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 650 -37.5 54
vertex 650 -87.5 62
vertex 700 -37.5 63.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 700 -37.5 63.5
vertex 650 -87.5 62
vertex 700 -87.5 73
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 700 -37.5 63.5
vertex 700 -87.5 73
vertex 750 -37.5 74.9
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 750 -37.5 74.9
vertex 700 -87.5 73
vertex 750 -87.5 82.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 750 -37.5 74.9
vertex 750 -87.5 82.5
vertex 800 -37.5 84.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 800 -37.5 84.4
vertex 750 -87.5 82.5
vertex 800 -87.5 84.1
endloop
endfacet
facet normal 0.4 -0.2 0.9
outer loop
vertex -700 -87.5 117.3
vertex -700 -137.5 104.1
vertex -650 -87.5 96
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -650 -87.5 96
vertex -700 -137.5 104.1
vertex -650 -137.5 87.5
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -650 -87.5 96
vertex -650 -137.5 87.5
vertex -600 -87.5 83.7
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -600 -87.5 83.7
vertex -650 -137.5 87.5
vertex -600 -137.5 81.3
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex -600 -87.5 83.7
vertex -600 -137.5 81.3
vertex -550 -87.5 63.3
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -550 -87.5 63.3
vertex -600 -137.5 81.3
vertex -550 -137.5 68.2
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -550 -87.5 63.3
vertex -550 -137.5 68.2
vertex -500 -87.5 52.5
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -500 -87.5 52.5
vertex -550 -137.5 68.2
vertex -500 -137.5 53.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -500 -87.5 52.5
vertex -500 -137.5 53.4
vertex -450 -87.5 45
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -450 -87.5 45
vertex -500 -137.5 53.4
vertex -450 -137.5 43.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -450 -87.5 45
vertex -450 -137.5 43.5
vertex -400 -87.5 39.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -400 -87.5 39.6
vertex -450 -137.5 43.5
vertex -400 -137.5 38.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -400 -87.5 39.6
vertex -400 -137.5 38.4
vertex -350 -87.5 38.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -350 -87.5 38.4
vertex -400 -137.5 38.4
vertex -350 -137.5 35.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -350 -87.5 38.4
vertex -350 -137.5 35.8
vertex -300 -87.5 39.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -300 -87.5 39.3
vertex -350 -137.5 35.8
vertex -300 -137.5 40.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -300 -87.5 39.3
vertex -300 -137.5 40.7
vertex -250 -87.5 44.9
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -250 -87.5 44.9
vertex -300 -137.5 40.7
vertex -250 -137.5 44.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -250 -87.5 44.9
vertex -250 -137.5 44.6
vertex -200 -87.5 46
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 -87.5 46
vertex -250 -137.5 44.6
vertex -200 -137.5 48.6
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -200 -87.5 46
vertex -200 -137.5 48.6
vertex -150 -87.5 16.3
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -150 -87.5 16.3
vertex -200 -137.5 48.6
vertex -150 -137.5 31.4
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -150 -87.5 16.3
vertex -150 -137.5 31.4
vertex -100 -87.5 0.6
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -100 -87.5 0.6
vertex -150 -137.5 31.4
vertex -100 -137.5 1.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 -87.5 0.6
vertex -100 -137.5 1.7
vertex -50 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 -87.5 -0.1
vertex -100 -137.5 1.7
vertex -50 -137.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 -87.5 -0.1
vertex -50 -137.5 -0.1
vertex 0 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -87.5 -0.1
vertex -50 -137.5 -0.1
vertex 0 -137.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -87.5 -0.1
vertex 0 -137.5 -0.1
vertex 50 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -87.5 -0.1
vertex 0 -137.5 -0.1
vertex 50 -137.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -87.5 -0.1
vertex 50 -137.5 -0.1
vertex 100 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -87.5 -0.1
vertex 50 -137.5 -0.1
vertex 100 -137.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -87.5 -0.1
vertex 100 -137.5 -0.1
vertex 150 -87.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -87.5 -0.1
vertex 100 -137.5 -0.1
vertex 150 -137.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -87.5 -0.1
vertex 150 -137.5 -0.1
vertex 200 -87.5 -0.1
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 200 -87.5 -0.1
vertex 150 -137.5 -0.1
vertex 200 -137.5 10.6
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 200 -87.5 -0.1
vertex 200 -137.5 10.6
vertex 250 -87.5 16
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 250 -87.5 16
vertex 200 -137.5 10.6
vertex 250 -137.5 38.4
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 250 -87.5 16
vertex 250 -137.5 38.4
vertex 300 -87.5 46
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 300 -87.5 46
vertex 250 -137.5 38.4
vertex 300 -137.5 42.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 300 -87.5 46
vertex 300 -137.5 42.8
vertex 350 -87.5 39.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 350 -87.5 39.6
vertex 300 -137.5 42.8
vertex 350 -137.5 36.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 350 -87.5 39.6
vertex 350 -137.5 36.5
vertex 400 -87.5 38.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 400 -87.5 38.4
vertex 350 -137.5 36.5
vertex 400 -137.5 37.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 400 -87.5 38.4
vertex 400 -137.5 37.9
vertex 450 -87.5 36.5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 450 -87.5 36.5
vertex 400 -137.5 37.9
vertex 450 -137.5 38.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 450 -87.5 36.5
vertex 450 -137.5 38.2
vertex 500 -87.5 39
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 500 -87.5 39
vertex 450 -137.5 38.2
vertex 500 -137.5 43.6
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 500 -87.5 39
vertex 500 -137.5 43.6
vertex 550 -87.5 48.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 550 -87.5 48.6
vertex 500 -137.5 43.6
vertex 550 -137.5 48.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 550 -87.5 48.6
vertex 550 -137.5 48.6
vertex 600 -87.5 52.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 600 -87.5 52.5
vertex 550 -137.5 48.6
vertex 600 -137.5 58.8
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 600 -87.5 52.5
vertex 600 -137.5 58.8
vertex 650 -87.5 62
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 650 -87.5 62
vertex 600 -137.5 58.8
vertex 650 -137.5 68.1
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 650 -87.5 62
vertex 650 -137.5 68.1
vertex 700 -87.5 73
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 700 -87.5 73
vertex 650 -137.5 68.1
vertex 700 -137.5 82.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 700 -87.5 73
vertex 700 -137.5 82.5
vertex 750 -87.5 82.5
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 750 -87.5 82.5
vertex 700 -137.5 82.5
vertex 750 -137.5 101.4
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 750 -87.5 82.5
vertex 750 -137.5 101.4
vertex 800 -87.5 84.1
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 800 -87.5 84.1
vertex 750 -137.5 101.4
vertex 800 -137.5 108.9
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -700 -137.5 104.1
vertex -700 -187.5 90.1
vertex -650 -137.5 87.5
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -650 -137.5 87.5
vertex -700 -187.5 90.1
vertex -650 -187.5 74.7
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -650 -137.5 87.5
vertex -650 -187.5 74.7
vertex -600 -137.5 81.3
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -600 -137.5 81.3
vertex -650 -187.5 74.7
vertex -600 -187.5 63
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -600 -137.5 81.3
vertex -600 -187.5 63
vertex -550 -137.5 68.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -550 -137.5 68.2
vertex -600 -187.5 63
vertex -550 -187.5 55.2
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -550 -137.5 68.2
vertex -550 -187.5 55.2
vertex -500 -137.5 53.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -500 -137.5 53.4
vertex -550 -187.5 55.2
vertex -500 -187.5 46.6
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -500 -137.5 53.4
vertex -500 -187.5 46.6
vertex -450 -137.5 43.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -450 -137.5 43.5
vertex -500 -187.5 46.6
vertex -450 -187.5 39.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -450 -137.5 43.5
vertex -450 -187.5 39.3
vertex -400 -137.5 38.4
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -400 -137.5 38.4
vertex -450 -187.5 39.3
vertex -400 -187.5 29.9
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -400 -137.5 38.4
vertex -400 -187.5 29.9
vertex -350 -137.5 35.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -350 -137.5 35.8
vertex -400 -187.5 29.9
vertex -350 -187.5 29
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -350 -137.5 35.8
vertex -350 -187.5 29
vertex -300 -137.5 40.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -300 -137.5 40.7
vertex -350 -187.5 29
vertex -300 -187.5 33.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -300 -137.5 40.7
vertex -300 -187.5 33.4
vertex -250 -137.5 44.6
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -250 -137.5 44.6
vertex -300 -187.5 33.4
vertex -250 -187.5 46
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -250 -137.5 44.6
vertex -250 -187.5 46
vertex -200 -137.5 48.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -200 -137.5 48.6
vertex -250 -187.5 46
vertex -200 -187.5 51
endloop
endfacet
facet normal 0.3 0 0.9
outer loop
vertex -200 -137.5 48.6
vertex -200 -187.5 51
vertex -150 -137.5 31.4
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -150 -137.5 31.4
vertex -200 -187.5 51
vertex -150 -187.5 51.8
endloop
endfacet
facet normal 0.5 0.3 0.8
outer loop
vertex -150 -137.5 31.4
vertex -150 -187.5 51.8
vertex -100 -137.5 1.7
endloop
endfacet
facet normal 0.4 0.4 0.8
outer loop
vertex -100 -137.5 1.7
vertex -150 -187.5 51.8
vertex -100 -187.5 26.1
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -100 -137.5 1.7
vertex -100 -187.5 26.1
vertex -50 -137.5 -0.1
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -50 -137.5 -0.1
vertex -100 -187.5 26.1
vertex -50 -187.5 3.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -50 -137.5 -0.1
vertex -50 -187.5 3.9
vertex 0 -137.5 -0.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 0 -137.5 -0.1
vertex -50 -187.5 3.9
vertex 0 -187.5 3.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 0 -137.5 -0.1
vertex 0 -187.5 3.5
vertex 50 -137.5 -0.1
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 50 -137.5 -0.1
vertex 0 -187.5 3.5
vertex 50 -187.5 0.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -137.5 -0.1
vertex 50 -187.5 0.6
vertex 100 -137.5 -0.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -137.5 -0.1
vertex 50 -187.5 0.6
vertex 100 -187.5 1.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -137.5 -0.1
vertex 100 -187.5 1.4
vertex 150 -137.5 -0.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 150 -137.5 -0.1
vertex 100 -187.5 1.4
vertex 150 -187.5 4.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 150 -137.5 -0.1
vertex 150 -187.5 4.7
vertex 200 -137.5 10.6
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 200 -137.5 10.6
vertex 150 -187.5 4.7
vertex 200 -187.5 33
endloop
endfacet
facet normal -0.5 0.4 0.8
outer loop
vertex 200 -137.5 10.6
vertex 200 -187.5 33
vertex 250 -137.5 38.4
endloop
endfacet
facet normal -0.6 0.6 0.5
outer loop
vertex 250 -137.5 38.4
vertex 200 -187.5 33
vertex 250 -187.5 98.5
endloop
endfacet
facet normal -0.1 0.8 0.6
outer loop
vertex 250 -137.5 38.4
vertex 250 -187.5 98.5
vertex 300 -137.5 42.8
endloop
endfacet
facet normal 0.5 0.4 0.8
outer loop
vertex 300 -137.5 42.8
vertex 250 -187.5 98.5
vertex 300 -187.5 66.1
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 300 -137.5 42.8
vertex 300 -187.5 66.1
vertex 350 -137.5 36.5
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex 350 -137.5 36.5
vertex 300 -187.5 66.1
vertex 350 -187.5 36.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 350 -137.5 36.5
vertex 350 -187.5 36.8
vertex 400 -137.5 37.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 400 -137.5 37.9
vertex 350 -187.5 36.8
vertex 400 -187.5 33.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 400 -137.5 37.9
vertex 400 -187.5 33.5
vertex 450 -137.5 38.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 450 -137.5 38.2
vertex 400 -187.5 33.5
vertex 450 -187.5 38.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 450 -137.5 38.2
vertex 450 -187.5 38.3
vertex 500 -137.5 43.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 500 -137.5 43.6
vertex 450 -187.5 38.3
vertex 500 -187.5 44.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 500 -137.5 43.6
vertex 500 -187.5 44.4
vertex 550 -137.5 48.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 550 -137.5 48.6
vertex 500 -187.5 44.4
vertex 550 -187.5 48
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 550 -137.5 48.6
vertex 550 -187.5 48
vertex 600 -137.5 58.8
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 600 -137.5 58.8
vertex 550 -187.5 48
vertex 600 -187.5 62
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 600 -137.5 58.8
vertex 600 -187.5 62
vertex 650 -137.5 68.1
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 650 -137.5 68.1
vertex 600 -187.5 62
vertex 650 -187.5 76.4
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 650 -137.5 68.1
vertex 650 -187.5 76.4
vertex 700 -137.5 82.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 700 -137.5 82.5
vertex 650 -187.5 76.4
vertex 700 -187.5 86.7
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 700 -137.5 82.5
vertex 700 -187.5 86.7
vertex 750 -137.5 101.4
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 750 -137.5 101.4
vertex 700 -187.5 86.7
vertex 750 -187.5 107.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 750 -137.5 101.4
vertex 750 -187.5 107.8
vertex 800 -137.5 108.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 800 -137.5 108.9
vertex 750 -187.5 107.8
vertex 800 -187.5 105
endloop
endfacet
facet normal 0.3 -0.2 0.9
outer loop
vertex -700 -187.5 90.1
vertex -700 -237.5 79.9
vertex -650 -187.5 74.7
endloop
endfacet
facet normal 0.4 -0.3 0.9
outer loop
vertex -650 -187.5 74.7
vertex -700 -237.5 79.9
vertex -650 -237.5 59.5
endloop
endfacet
facet normal 0.2 -0.3 0.9
outer loop
vertex -650 -187.5 74.7
vertex -650 -237.5 59.5
vertex -600 -187.5 63
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -600 -187.5 63
vertex -650 -237.5 59.5
vertex -600 -237.5 51.5
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -600 -187.5 63
vertex -600 -237.5 51.5
vertex -550 -187.5 55.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -550 -187.5 55.2
vertex -600 -237.5 51.5
vertex -550 -237.5 45.6
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -550 -187.5 55.2
vertex -550 -237.5 45.6
vertex -500 -187.5 46.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -500 -187.5 46.6
vertex -550 -237.5 45.6
vertex -500 -237.5 39.2
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -500 -187.5 46.6
vertex -500 -237.5 39.2
vertex -450 -187.5 39.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -450 -187.5 39.3
vertex -500 -237.5 39.2
vertex -450 -237.5 36.6
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -450 -187.5 39.3
vertex -450 -237.5 36.6
vertex -400 -187.5 29.9
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -400 -187.5 29.9
vertex -450 -237.5 36.6
vertex -400 -237.5 28
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -400 -187.5 29.9
vertex -400 -237.5 28
vertex -350 -187.5 29
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -350 -187.5 29
vertex -400 -237.5 28
vertex -350 -237.5 36.5
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -350 -187.5 29
vertex -350 -237.5 36.5
vertex -300 -187.5 33.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -300 -187.5 33.4
vertex -350 -237.5 36.5
vertex -300 -237.5 30.7
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -300 -187.5 33.4
vertex -300 -237.5 30.7
vertex -250 -187.5 46
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex -250 -187.5 46
vertex -300 -237.5 30.7
vertex -250 -237.5 44.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -250 -187.5 46
vertex -250 -237.5 44.2
vertex -200 -187.5 51
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -200 -187.5 51
vertex -250 -237.5 44.2
vertex -200 -237.5 52.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -200 -187.5 51
vertex -200 -237.5 52.4
vertex -150 -187.5 51.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 -187.5 51.8
vertex -200 -237.5 52.4
vertex -150 -237.5 53.6
endloop
endfacet
facet normal 0.5 0 0.9
outer loop
vertex -150 -187.5 51.8
vertex -150 -237.5 53.6
vertex -100 -187.5 26.1
endloop
endfacet
facet normal -0.1 0.5 0.8
outer loop
vertex -100 -187.5 26.1
vertex -150 -237.5 53.6
vertex -100 -237.5 57.6
endloop
endfacet
facet normal 0.4 0.5 0.8
outer loop
vertex -100 -187.5 26.1
vertex -100 -237.5 57.6
vertex -50 -187.5 3.9
endloop
endfacet
facet normal 0.3 0.6 0.8
outer loop
vertex -50 -187.5 3.9
vertex -100 -237.5 57.6
vertex -50 -237.5 40.8
endloop
endfacet
facet normal 0 0.6 0.8
outer loop
vertex -50 -187.5 3.9
vertex -50 -237.5 40.8
vertex 0 -187.5 3.5
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex 0 -187.5 3.5
vertex -50 -237.5 40.8
vertex 0 -237.5 29.3
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex 0 -187.5 3.5
vertex 0 -237.5 29.3
vertex 50 -187.5 0.6
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex 50 -187.5 0.6
vertex 0 -237.5 29.3
vertex 50 -237.5 22.1
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 50 -187.5 0.6
vertex 50 -237.5 22.1
vertex 100 -187.5 1.4
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex 100 -187.5 1.4
vertex 50 -237.5 22.1
vertex 100 -237.5 28.1
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex 100 -187.5 1.4
vertex 100 -237.5 28.1
vertex 150 -187.5 4.7
endloop
endfacet
facet normal -0.2 0.6 0.8
outer loop
vertex 150 -187.5 4.7
vertex 100 -237.5 28.1
vertex 150 -237.5 41.1
endloop
endfacet
facet normal -0.4 0.5 0.7
outer loop
vertex 150 -187.5 4.7
vertex 150 -237.5 41.1
vertex 200 -187.5 33
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 200 -187.5 33
vertex 150 -237.5 41.1
vertex 200 -237.5 54
endloop
endfacet
facet normal -0.8 0.2 0.6
outer loop
vertex 200 -187.5 33
vertex 200 -237.5 54
vertex 250 -187.5 98.5
endloop
endfacet
facet normal -0.4 -0.3 0.8
outer loop
vertex 250 -187.5 98.5
vertex 200 -237.5 54
vertex 250 -237.5 80.4
endloop
endfacet
facet normal 0.5 -0.3 0.8
outer loop
vertex 250 -187.5 98.5
vertex 250 -237.5 80.4
vertex 300 -187.5 66.1
endloop
endfacet
facet normal 0.3 -0.1 0.9
outer loop
vertex 300 -187.5 66.1
vertex 250 -237.5 80.4
vertex 300 -237.5 62.3
endloop
endfacet
facet normal 0.5 -0.1 0.9
outer loop
vertex 300 -187.5 66.1
vertex 300 -237.5 62.3
vertex 350 -187.5 36.8
endloop
endfacet
facet normal 0.4 0 0.9
outer loop
vertex 350 -187.5 36.8
vertex 300 -237.5 62.3
vertex 350 -237.5 38.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 350 -187.5 36.8
vertex 350 -237.5 38.9
vertex 400 -187.5 33.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 400 -187.5 33.5
vertex 350 -237.5 38.9
vertex 400 -237.5 35.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 400 -187.5 33.5
vertex 400 -237.5 35.6
vertex 450 -187.5 38.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 450 -187.5 38.3
vertex 400 -237.5 35.6
vertex 450 -237.5 36.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 450 -187.5 38.3
vertex 450 -237.5 36.6
vertex 500 -187.5 44.4
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 500 -187.5 44.4
vertex 450 -237.5 36.6
vertex 500 -237.5 45.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 500 -187.5 44.4
vertex 500 -237.5 45.7
vertex 550 -187.5 48
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 550 -187.5 48
vertex 500 -237.5 45.7
vertex 550 -237.5 57
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 550 -187.5 48
vertex 550 -237.5 57
vertex 600 -187.5 62
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 600 -187.5 62
vertex 550 -237.5 57
vertex 600 -237.5 64.1
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 600 -187.5 62
vertex 600 -237.5 64.1
vertex 650 -187.5 76.4
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 650 -187.5 76.4
vertex 600 -237.5 64.1
vertex 650 -237.5 77.5
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 650 -187.5 76.4
vertex 650 -237.5 77.5
vertex 700 -187.5 86.7
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 700 -187.5 86.7
vertex 650 -237.5 77.5
vertex 700 -237.5 88.4
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 700 -187.5 86.7
vertex 700 -237.5 88.4
vertex 750 -187.5 107.8
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 750 -187.5 107.8
vertex 700 -237.5 88.4
vertex 750 -237.5 101
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 750 -187.5 107.8
vertex 750 -237.5 101
vertex 800 -187.5 105
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 800 -187.5 105
vertex 750 -237.5 101
vertex 800 -237.5 104
endloop
endfacet
facet normal 0.4 -0.3 0.9
outer loop
vertex -700 -237.5 79.9
vertex -700 -287.5 62.4
vertex -650 -237.5 59.5
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -650 -237.5 59.5
vertex -700 -287.5 62.4
vertex -650 -287.5 53.9
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -650 -237.5 59.5
vertex -650 -287.5 53.9
vertex -600 -237.5 51.5
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -600 -237.5 51.5
vertex -650 -287.5 53.9
vertex -600 -287.5 45.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -600 -237.5 51.5
vertex -600 -287.5 45.6
vertex -550 -237.5 45.6
endloop
endfacet
facet normal 0.3 -0.3 0.9
outer loop
vertex -550 -237.5 45.6
vertex -600 -287.5 45.6
vertex -550 -287.5 32.2
endloop
endfacet
facet normal 0.1 -0.3 1
outer loop
vertex -550 -237.5 45.6
vertex -550 -287.5 32.2
vertex -500 -237.5 39.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -500 -237.5 39.2
vertex -550 -287.5 32.2
vertex -500 -287.5 26.7
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -500 -237.5 39.2
vertex -500 -287.5 26.7
vertex -450 -237.5 36.6
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -450 -237.5 36.6
vertex -500 -287.5 26.7
vertex -450 -287.5 28.1
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex -450 -237.5 36.6
vertex -450 -287.5 28.1
vertex -400 -237.5 28
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -400 -237.5 28
vertex -450 -287.5 28.1
vertex -400 -287.5 29.7
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -400 -237.5 28
vertex -400 -287.5 29.7
vertex -350 -237.5 36.5
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -350 -237.5 36.5
vertex -400 -287.5 29.7
vertex -350 -287.5 33.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -350 -237.5 36.5
vertex -350 -287.5 33.3
vertex -300 -237.5 30.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -300 -237.5 30.7
vertex -350 -287.5 33.3
vertex -300 -287.5 33.7
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex -300 -237.5 30.7
vertex -300 -287.5 33.7
vertex -250 -237.5 44.2
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -250 -237.5 44.2
vertex -300 -287.5 33.7
vertex -250 -287.5 38.6
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex -250 -237.5 44.2
vertex -250 -287.5 38.6
vertex -200 -237.5 52.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex -200 -237.5 52.4
vertex -250 -287.5 38.6
vertex -200 -287.5 45.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -200 -237.5 52.4
vertex -200 -287.5 45.5
vertex -150 -237.5 53.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -150 -237.5 53.6
vertex -200 -287.5 45.5
vertex -150 -287.5 53
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -150 -237.5 53.6
vertex -150 -287.5 53
vertex -100 -237.5 57.6
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -100 -237.5 57.6
vertex -150 -287.5 53
vertex -100 -287.5 56.2
endloop
endfacet
facet normal 0.3 0 0.9
outer loop
vertex -100 -237.5 57.6
vertex -100 -287.5 56.2
vertex -50 -237.5 40.8
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -50 -237.5 40.8
vertex -100 -287.5 56.2
vertex -50 -287.5 54.6
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -50 -237.5 40.8
vertex -50 -287.5 54.6
vertex 0 -237.5 29.3
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex 0 -237.5 29.3
vertex -50 -287.5 54.6
vertex 0 -287.5 54.8
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex 0 -237.5 29.3
vertex 0 -287.5 54.8
vertex 50 -237.5 22.1
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex 50 -237.5 22.1
vertex 0 -287.5 54.8
vertex 50 -287.5 48.3
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex 50 -237.5 22.1
vertex 50 -287.5 48.3
vertex 100 -237.5 28.1
endloop
endfacet
facet normal -0.1 0.5 0.9
outer loop
vertex 100 -237.5 28.1
vertex 50 -287.5 48.3
vertex 100 -287.5 54.4
endloop
endfacet
facet normal -0.2 0.5 0.9
outer loop
vertex 100 -237.5 28.1
vertex 100 -287.5 54.4
vertex 150 -237.5 41.1
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 150 -237.5 41.1
vertex 100 -287.5 54.4
vertex 150 -287.5 55.2
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 150 -237.5 41.1
vertex 150 -287.5 55.2
vertex 200 -237.5 54
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 200 -237.5 54
vertex 150 -287.5 55.2
vertex 200 -287.5 53.8
endloop
endfacet
facet normal -0.5 0 0.9
outer loop
vertex 200 -237.5 54
vertex 200 -287.5 53.8
vertex 250 -237.5 80.4
endloop
endfacet
facet normal 0.1 -0.6 0.8
outer loop
vertex 250 -237.5 80.4
vertex 200 -287.5 53.8
vertex 250 -287.5 45.6
endloop
endfacet
facet normal 0.3 -0.5 0.8
outer loop
vertex 250 -237.5 80.4
vertex 250 -287.5 45.6
vertex 300 -237.5 62.3
endloop
endfacet
facet normal 0.1 -0.4 0.9
outer loop
vertex 300 -237.5 62.3
vertex 250 -287.5 45.6
vertex 300 -287.5 38.4
endloop
endfacet
facet normal 0.4 -0.4 0.8
outer loop
vertex 300 -237.5 62.3
vertex 300 -287.5 38.4
vertex 350 -237.5 38.9
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 350 -237.5 38.9
vertex 300 -287.5 38.4
vertex 350 -287.5 36.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 350 -237.5 38.9
vertex 350 -287.5 36.3
vertex 400 -237.5 35.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -237.5 35.6
vertex 350 -287.5 36.3
vertex 400 -287.5 38.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -237.5 35.6
vertex 400 -287.5 38.8
vertex 450 -237.5 36.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 450 -237.5 36.6
vertex 400 -287.5 38.8
vertex 450 -287.5 37.6
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 450 -237.5 36.6
vertex 450 -287.5 37.6
vertex 500 -237.5 45.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 500 -237.5 45.7
vertex 450 -287.5 37.6
vertex 500 -287.5 40.1
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 500 -237.5 45.7
vertex 500 -287.5 40.1
vertex 550 -237.5 57
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 550 -237.5 57
vertex 500 -287.5 40.1
vertex 550 -287.5 48.5
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 550 -237.5 57
vertex 550 -287.5 48.5
vertex 600 -237.5 64.1
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 600 -237.5 64.1
vertex 550 -287.5 48.5
vertex 600 -287.5 56.4
endloop
endfacet
facet normal -0.3 -0.1 1
outer loop
vertex 600 -237.5 64.1
vertex 600 -287.5 56.4
vertex 650 -237.5 77.5
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 650 -237.5 77.5
vertex 600 -287.5 56.4
vertex 650 -287.5 76
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 650 -237.5 77.5
vertex 650 -287.5 76
vertex 700 -237.5 88.4
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 700 -237.5 88.4
vertex 650 -287.5 76
vertex 700 -287.5 84.4
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 700 -237.5 88.4
vertex 700 -287.5 84.4
vertex 750 -237.5 101
endloop
endfacet
facet normal -0.2 -0.2 1
outer loop
vertex 750 -237.5 101
vertex 700 -287.5 84.4
vertex 750 -287.5 93.2
endloop
endfacet
facet normal -0.1 -0.2 1
outer loop
vertex 750 -237.5 101
vertex 750 -287.5 93.2
vertex 800 -237.5 104
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 800 -237.5 104
vertex 750 -287.5 93.2
vertex 800 -287.5 97.1
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -700 -287.5 62.4
vertex -700 -337.5 71.2
vertex -650 -287.5 53.9
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -650 -287.5 53.9
vertex -700 -337.5 71.2
vertex -650 -337.5 55.6
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -650 -287.5 53.9
vertex -650 -337.5 55.6
vertex -600 -287.5 45.6
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -600 -287.5 45.6
vertex -650 -337.5 55.6
vertex -600 -337.5 41.7
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -600 -287.5 45.6
vertex -600 -337.5 41.7
vertex -550 -287.5 32.2
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex -550 -287.5 32.2
vertex -600 -337.5 41.7
vertex -550 -337.5 31.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -550 -287.5 32.2
vertex -550 -337.5 31.8
vertex -500 -287.5 26.7
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -500 -287.5 26.7
vertex -550 -337.5 31.8
vertex -500 -337.5 21
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -500 -287.5 26.7
vertex -500 -337.5 21
vertex -450 -287.5 28.1
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -450 -287.5 28.1
vertex -500 -337.5 21
vertex -450 -337.5 28.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -450 -287.5 28.1
vertex -450 -337.5 28.6
vertex -400 -287.5 29.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -400 -287.5 29.7
vertex -450 -337.5 28.6
vertex -400 -337.5 30.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -400 -287.5 29.7
vertex -400 -337.5 30.5
vertex -350 -287.5 33.3
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -350 -287.5 33.3
vertex -400 -337.5 30.5
vertex -350 -337.5 33.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -350 -287.5 33.3
vertex -350 -337.5 33.9
vertex -300 -287.5 33.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -300 -287.5 33.7
vertex -350 -337.5 33.9
vertex -300 -337.5 38.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -300 -287.5 33.7
vertex -300 -337.5 38.6
vertex -250 -287.5 38.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 -287.5 38.6
vertex -300 -337.5 38.6
vertex -250 -337.5 42
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -250 -287.5 38.6
vertex -250 -337.5 42
vertex -200 -287.5 45.5
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -200 -287.5 45.5
vertex -250 -337.5 42
vertex -200 -337.5 44.8
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -200 -287.5 45.5
vertex -200 -337.5 44.8
vertex -150 -287.5 53
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex -150 -287.5 53
vertex -200 -337.5 44.8
vertex -150 -337.5 55.1
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -150 -287.5 53
vertex -150 -337.5 55.1
vertex -100 -287.5 56.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 -287.5 56.2
vertex -150 -337.5 55.1
vertex -100 -337.5 55.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 -287.5 56.2
vertex -100 -337.5 55.2
vertex -50 -287.5 54.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 -287.5 54.6
vertex -100 -337.5 55.2
vertex -50 -337.5 53.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -50 -287.5 54.6
vertex -50 -337.5 53.7
vertex 0 -287.5 54.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 0 -287.5 54.8
vertex -50 -337.5 53.7
vertex 0 -337.5 48.7
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 0 -287.5 54.8
vertex 0 -337.5 48.7
vertex 50 -287.5 48.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 50 -287.5 48.3
vertex 0 -337.5 48.7
vertex 50 -337.5 45.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 50 -287.5 48.3
vertex 50 -337.5 45.3
vertex 100 -287.5 54.4
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 100 -287.5 54.4
vertex 50 -337.5 45.3
vertex 100 -337.5 49.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 100 -287.5 54.4
vertex 100 -337.5 49.1
vertex 150 -287.5 55.2
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 150 -287.5 55.2
vertex 100 -337.5 49.1
vertex 150 -337.5 44.4
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 150 -287.5 55.2
vertex 150 -337.5 44.4
vertex 200 -287.5 53.8
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 200 -287.5 53.8
vertex 150 -337.5 44.4
vertex 200 -337.5 44.7
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 200 -287.5 53.8
vertex 200 -337.5 44.7
vertex 250 -287.5 45.6
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 250 -287.5 45.6
vertex 200 -337.5 44.7
vertex 250 -337.5 40.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 250 -287.5 45.6
vertex 250 -337.5 40.9
vertex 300 -287.5 38.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 300 -287.5 38.4
vertex 250 -337.5 40.9
vertex 300 -337.5 40.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 300 -287.5 38.4
vertex 300 -337.5 40.3
vertex 350 -287.5 36.3
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 350 -287.5 36.3
vertex 300 -337.5 40.3
vertex 350 -337.5 45.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 350 -287.5 36.3
vertex 350 -337.5 45.3
vertex 400 -287.5 38.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 400 -287.5 38.8
vertex 350 -337.5 45.3
vertex 400 -337.5 42.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -287.5 38.8
vertex 400 -337.5 42.4
vertex 450 -287.5 37.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 450 -287.5 37.6
vertex 400 -337.5 42.4
vertex 450 -337.5 41.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 450 -287.5 37.6
vertex 450 -337.5 41.6
vertex 500 -287.5 40.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 500 -287.5 40.1
vertex 450 -337.5 41.6
vertex 500 -337.5 41.1
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 500 -287.5 40.1
vertex 500 -337.5 41.1
vertex 550 -287.5 48.5
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 550 -287.5 48.5
vertex 500 -337.5 41.1
vertex 550 -337.5 49.9
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 550 -287.5 48.5
vertex 550 -337.5 49.9
vertex 600 -287.5 56.4
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 600 -287.5 56.4
vertex 550 -337.5 49.9
vertex 600 -337.5 62.6
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 600 -287.5 56.4
vertex 600 -337.5 62.6
vertex 650 -287.5 76
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 650 -287.5 76
vertex 600 -337.5 62.6
vertex 650 -337.5 75.7
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 650 -287.5 76
vertex 650 -337.5 75.7
vertex 700 -287.5 84.4
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 700 -287.5 84.4
vertex 650 -337.5 75.7
vertex 700 -337.5 83.8
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 700 -287.5 84.4
vertex 700 -337.5 83.8
vertex 750 -287.5 93.2
endloop
endfacet
facet normal -0.3 0.1 1
outer loop
vertex 750 -287.5 93.2
vertex 700 -337.5 83.8
vertex 750 -337.5 97.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 750 -287.5 93.2
vertex 750 -337.5 97.3
vertex 800 -287.5 97.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 800 -287.5 97.1
vertex 750 -337.5 97.3
vertex 800 -337.5 102.8
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -700 -337.5 71.2
vertex -700 -387.5 71.9
vertex -650 -337.5 55.6
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -650 -337.5 55.6
vertex -700 -387.5 71.9
vertex -650 -387.5 56.9
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -650 -337.5 55.6
vertex -650 -387.5 56.9
vertex -600 -337.5 41.7
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -600 -337.5 41.7
vertex -650 -387.5 56.9
vertex -600 -387.5 49.2
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -600 -337.5 41.7
vertex -600 -387.5 49.2
vertex -550 -337.5 31.8
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -550 -337.5 31.8
vertex -600 -387.5 49.2
vertex -550 -387.5 41.3
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -550 -337.5 31.8
vertex -550 -387.5 41.3
vertex -500 -337.5 21
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -500 -337.5 21
vertex -550 -387.5 41.3
vertex -500 -387.5 36.5
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -500 -337.5 21
vertex -500 -387.5 36.5
vertex -450 -337.5 28.6
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex -450 -337.5 28.6
vertex -500 -387.5 36.5
vertex -450 -387.5 45.7
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex -450 -337.5 28.6
vertex -450 -387.5 45.7
vertex -400 -337.5 30.5
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -400 -337.5 30.5
vertex -450 -387.5 45.7
vertex -400 -387.5 50
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -400 -337.5 30.5
vertex -400 -387.5 50
vertex -350 -337.5 33.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -350 -337.5 33.9
vertex -400 -387.5 50
vertex -350 -387.5 39.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -350 -337.5 33.9
vertex -350 -387.5 39.3
vertex -300 -337.5 38.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -300 -337.5 38.6
vertex -350 -387.5 39.3
vertex -300 -387.5 43
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -300 -337.5 38.6
vertex -300 -387.5 43
vertex -250 -337.5 42
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -250 -337.5 42
vertex -300 -387.5 43
vertex -250 -387.5 40.9
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex -250 -337.5 42
vertex -250 -387.5 40.9
vertex -200 -337.5 44.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -200 -337.5 44.8
vertex -250 -387.5 40.9
vertex -200 -387.5 47.6
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex -200 -337.5 44.8
vertex -200 -387.5 47.6
vertex -150 -337.5 55.1
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 -337.5 55.1
vertex -200 -387.5 47.6
vertex -150 -387.5 46
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -150 -337.5 55.1
vertex -150 -387.5 46
vertex -100 -337.5 55.2
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 -337.5 55.2
vertex -150 -387.5 46
vertex -100 -387.5 45.6
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex -100 -337.5 55.2
vertex -100 -387.5 45.6
vertex -50 -337.5 53.7
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -50 -337.5 53.7
vertex -100 -387.5 45.6
vertex -50 -387.5 42.5
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex -50 -337.5 53.7
vertex -50 -387.5 42.5
vertex 0 -337.5 48.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 0 -337.5 48.7
vertex -50 -387.5 42.5
vertex 0 -387.5 41.2
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 0 -337.5 48.7
vertex 0 -387.5 41.2
vertex 50 -337.5 45.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 50 -337.5 45.3
vertex 0 -387.5 41.2
vertex 50 -387.5 42.3
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 50 -337.5 45.3
vertex 50 -387.5 42.3
vertex 100 -337.5 49.1
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 100 -337.5 49.1
vertex 50 -387.5 42.3
vertex 100 -387.5 41.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 100 -337.5 49.1
vertex 100 -387.5 41.8
vertex 150 -337.5 44.4
endloop
endfacet
facet normal 0.1 -0.2 1
outer loop
vertex 150 -337.5 44.4
vertex 100 -387.5 41.8
vertex 150 -387.5 36
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 150 -337.5 44.4
vertex 150 -387.5 36
vertex 200 -337.5 44.7
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 200 -337.5 44.7
vertex 150 -387.5 36
vertex 200 -387.5 41.4
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 200 -337.5 44.7
vertex 200 -387.5 41.4
vertex 250 -337.5 40.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 250 -337.5 40.9
vertex 200 -387.5 41.4
vertex 250 -387.5 41.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 250 -337.5 40.9
vertex 250 -387.5 41.1
vertex 300 -337.5 40.3
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 300 -337.5 40.3
vertex 250 -387.5 41.1
vertex 300 -387.5 36.8
endloop
endfacet
facet normal -0.1 -0.1 1
outer loop
vertex 300 -337.5 40.3
vertex 300 -387.5 36.8
vertex 350 -337.5 45.3
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 350 -337.5 45.3
vertex 300 -387.5 36.8
vertex 350 -387.5 48.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 350 -337.5 45.3
vertex 350 -387.5 48.1
vertex 400 -337.5 42.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -337.5 42.4
vertex 350 -387.5 48.1
vertex 400 -387.5 48.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 400 -337.5 42.4
vertex 400 -387.5 48.3
vertex 450 -337.5 41.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 450 -337.5 41.6
vertex 400 -387.5 48.3
vertex 450 -387.5 47.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 450 -337.5 41.6
vertex 450 -387.5 47.4
vertex 500 -337.5 41.1
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 500 -337.5 41.1
vertex 450 -387.5 47.4
vertex 500 -387.5 57.3
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 500 -337.5 41.1
vertex 500 -387.5 57.3
vertex 550 -337.5 49.9
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 550 -337.5 49.9
vertex 500 -387.5 57.3
vertex 550 -387.5 66.8
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 550 -337.5 49.9
vertex 550 -387.5 66.8
vertex 600 -337.5 62.6
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 600 -337.5 62.6
vertex 550 -387.5 66.8
vertex 600 -387.5 79.5
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 600 -337.5 62.6
vertex 600 -387.5 79.5
vertex 650 -337.5 75.7
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 650 -337.5 75.7
vertex 600 -387.5 79.5
vertex 650 -387.5 86
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 650 -337.5 75.7
vertex 650 -387.5 86
vertex 700 -337.5 83.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 700 -337.5 83.8
vertex 650 -387.5 86
vertex 700 -387.5 93.3
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 700 -337.5 83.8
vertex 700 -387.5 93.3
vertex 750 -337.5 97.3
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 750 -337.5 97.3
vertex 700 -387.5 93.3
vertex 750 -387.5 102.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 750 -337.5 97.3
vertex 750 -387.5 102.6
vertex 800 -337.5 102.8
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 800 -337.5 102.8
vertex 750 -387.5 102.6
vertex 800 -387.5 110.8
endloop
endfacet
facet normal 0.2 0.5 0.8
outer loop
vertex -700 -387.5 71.9
vertex -700 -437.5 102.2
vertex -650 -387.5 56.9
endloop
endfacet
facet normal 0.1 0.6 0.8
outer loop
vertex -650 -387.5 56.9
vertex -700 -437.5 102.2
vertex -650 -437.5 95.4
endloop
endfacet
facet normal 0.1 0.6 0.8
outer loop
vertex -650 -387.5 56.9
vertex -650 -437.5 95.4
vertex -600 -387.5 49.2
endloop
endfacet
facet normal 0.3 0.4 0.8
outer loop
vertex -600 -387.5 49.2
vertex -650 -437.5 95.4
vertex -600 -437.5 75.4
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -600 -387.5 49.2
vertex -600 -437.5 75.4
vertex -550 -387.5 41.3
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -550 -387.5 41.3
vertex -600 -437.5 75.4
vertex -550 -437.5 64.3
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -550 -387.5 41.3
vertex -550 -437.5 64.3
vertex -500 -387.5 36.5
endloop
endfacet
facet normal 0 0.5 0.9
outer loop
vertex -500 -387.5 36.5
vertex -550 -437.5 64.3
vertex -500 -437.5 63.7
endloop
endfacet
facet normal -0.2 0.5 0.9
outer loop
vertex -500 -387.5 36.5
vertex -500 -437.5 63.7
vertex -450 -387.5 45.7
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex -450 -387.5 45.7
vertex -500 -437.5 63.7
vertex -450 -437.5 62.7
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -450 -387.5 45.7
vertex -450 -437.5 62.7
vertex -400 -387.5 50
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -400 -387.5 50
vertex -450 -437.5 62.7
vertex -400 -437.5 59.6
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -400 -387.5 50
vertex -400 -437.5 59.6
vertex -350 -387.5 39.3
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -350 -387.5 39.3
vertex -400 -437.5 59.6
vertex -350 -437.5 56.1
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -350 -387.5 39.3
vertex -350 -437.5 56.1
vertex -300 -387.5 43
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -300 -387.5 43
vertex -350 -437.5 56.1
vertex -300 -437.5 57.4
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -300 -387.5 43
vertex -300 -437.5 57.4
vertex -250 -387.5 40.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -250 -387.5 40.9
vertex -300 -437.5 57.4
vertex -250 -437.5 50.2
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -250 -387.5 40.9
vertex -250 -437.5 50.2
vertex -200 -387.5 47.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -200 -387.5 47.6
vertex -250 -437.5 50.2
vertex -200 -437.5 50.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -200 -387.5 47.6
vertex -200 -437.5 50.2
vertex -150 -387.5 46
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -150 -387.5 46
vertex -200 -437.5 50.2
vertex -150 -437.5 46.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -150 -387.5 46
vertex -150 -437.5 46.8
vertex -100 -387.5 45.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -100 -387.5 45.6
vertex -150 -437.5 46.8
vertex -100 -437.5 44.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -100 -387.5 45.6
vertex -100 -437.5 44.9
vertex -50 -387.5 42.5
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex -50 -387.5 42.5
vertex -100 -437.5 44.9
vertex -50 -437.5 38.6
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex -50 -387.5 42.5
vertex -50 -437.5 38.6
vertex 0 -387.5 41.2
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 0 -387.5 41.2
vertex -50 -437.5 38.6
vertex 0 -437.5 34.7
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 0 -387.5 41.2
vertex 0 -437.5 34.7
vertex 50 -387.5 42.3
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 50 -387.5 42.3
vertex 0 -437.5 34.7
vertex 50 -437.5 36.6
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 50 -387.5 42.3
vertex 50 -437.5 36.6
vertex 100 -387.5 41.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 100 -387.5 41.8
vertex 50 -437.5 36.6
vertex 100 -437.5 38.7
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 100 -387.5 41.8
vertex 100 -437.5 38.7
vertex 150 -387.5 36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -387.5 36
vertex 100 -437.5 38.7
vertex 150 -437.5 37.7
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 150 -387.5 36
vertex 150 -437.5 37.7
vertex 200 -387.5 41.4
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 200 -387.5 41.4
vertex 150 -437.5 37.7
vertex 200 -437.5 37.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 200 -387.5 41.4
vertex 200 -437.5 37.8
vertex 250 -387.5 41.1
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 250 -387.5 41.1
vertex 200 -437.5 37.8
vertex 250 -437.5 44.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 250 -387.5 41.1
vertex 250 -437.5 44.2
vertex 300 -387.5 36.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 300 -387.5 36.8
vertex 250 -437.5 44.2
vertex 300 -437.5 39
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 300 -387.5 36.8
vertex 300 -437.5 39
vertex 350 -387.5 48.1
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 350 -387.5 48.1
vertex 300 -437.5 39
vertex 350 -437.5 49.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 350 -387.5 48.1
vertex 350 -437.5 49.1
vertex 400 -387.5 48.3
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 400 -387.5 48.3
vertex 350 -437.5 49.1
vertex 400 -437.5 56.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 400 -387.5 48.3
vertex 400 -437.5 56.2
vertex 450 -387.5 47.4
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 450 -387.5 47.4
vertex 400 -437.5 56.2
vertex 450 -437.5 64.5
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 450 -387.5 47.4
vertex 450 -437.5 64.5
vertex 500 -387.5 57.3
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 500 -387.5 57.3
vertex 450 -437.5 64.5
vertex 500 -437.5 71.6
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 500 -387.5 57.3
vertex 500 -437.5 71.6
vertex 550 -387.5 66.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 550 -387.5 66.8
vertex 500 -437.5 71.6
vertex 550 -437.5 75.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 550 -387.5 66.8
vertex 550 -437.5 75.3
vertex 600 -387.5 79.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 600 -387.5 79.5
vertex 550 -437.5 75.3
vertex 600 -437.5 87.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 600 -387.5 79.5
vertex 600 -437.5 87.8
vertex 650 -387.5 86
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 650 -387.5 86
vertex 600 -437.5 87.8
vertex 650 -437.5 96.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 650 -387.5 86
vertex 650 -437.5 96.4
vertex 700 -387.5 93.3
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 700 -387.5 93.3
vertex 650 -437.5 96.4
vertex 700 -437.5 102
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 700 -387.5 93.3
vertex 700 -437.5 102
vertex 750 -387.5 102.6
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 750 -387.5 102.6
vertex 700 -437.5 102
vertex 750 -437.5 120.4
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 750 -387.5 102.6
vertex 750 -437.5 120.4
vertex 800 -387.5 110.8
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 800 -387.5 110.8
vertex 750 -437.5 120.4
vertex 800 -437.5 127.2
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -700 -437.5 102.2
vertex -700 -487.5 127.1
vertex -650 -437.5 95.4
endloop
endfacet
facet normal 0.1 0.5 0.9
outer loop
vertex -650 -437.5 95.4
vertex -700 -487.5 127.1
vertex -650 -487.5 123.5
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex -650 -437.5 95.4
vertex -650 -487.5 123.5
vertex -600 -437.5 75.4
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex -600 -437.5 75.4
vertex -650 -487.5 123.5
vertex -600 -487.5 104.9
endloop
endfacet
facet normal 0.2 0.5 0.8
outer loop
vertex -600 -437.5 75.4
vertex -600 -487.5 104.9
vertex -550 -437.5 64.3
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -550 -437.5 64.3
vertex -600 -487.5 104.9
vertex -550 -487.5 89
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -550 -437.5 64.3
vertex -550 -487.5 89
vertex -500 -437.5 63.7
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -500 -437.5 63.7
vertex -550 -487.5 89
vertex -500 -487.5 84.8
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -500 -437.5 63.7
vertex -500 -487.5 84.8
vertex -450 -437.5 62.7
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -450 -437.5 62.7
vertex -500 -487.5 84.8
vertex -450 -487.5 79
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -450 -437.5 62.7
vertex -450 -487.5 79
vertex -400 -437.5 59.6
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -400 -437.5 59.6
vertex -450 -487.5 79
vertex -400 -487.5 80.6
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -400 -437.5 59.6
vertex -400 -487.5 80.6
vertex -350 -437.5 56.1
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -350 -437.5 56.1
vertex -400 -487.5 80.6
vertex -350 -487.5 70
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -350 -437.5 56.1
vertex -350 -487.5 70
vertex -300 -437.5 57.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -300 -437.5 57.4
vertex -350 -487.5 70
vertex -300 -487.5 62.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -300 -437.5 57.4
vertex -300 -487.5 62.6
vertex -250 -437.5 50.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -250 -437.5 50.2
vertex -300 -487.5 62.6
vertex -250 -487.5 61
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -250 -437.5 50.2
vertex -250 -487.5 61
vertex -200 -437.5 50.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -200 -437.5 50.2
vertex -250 -487.5 61
vertex -200 -487.5 60.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -200 -437.5 50.2
vertex -200 -487.5 60.9
vertex -150 -437.5 46.8
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -150 -437.5 46.8
vertex -200 -487.5 60.9
vertex -150 -487.5 56.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -150 -437.5 46.8
vertex -150 -487.5 56.4
vertex -100 -437.5 44.9
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -100 -437.5 44.9
vertex -150 -487.5 56.4
vertex -100 -487.5 52.3
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -100 -437.5 44.9
vertex -100 -487.5 52.3
vertex -50 -437.5 38.6
endloop
endfacet
facet normal 0.3 0 1
outer loop
vertex -50 -437.5 38.6
vertex -100 -487.5 52.3
vertex -50 -487.5 38
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex -50 -437.5 38.6
vertex -50 -487.5 38
vertex 0 -437.5 34.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 0 -437.5 34.7
vertex -50 -487.5 38
vertex 0 -487.5 41.4
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 0 -437.5 34.7
vertex 0 -487.5 41.4
vertex 50 -437.5 36.6
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 50 -437.5 36.6
vertex 0 -487.5 41.4
vertex 50 -487.5 40
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 50 -437.5 36.6
vertex 50 -487.5 40
vertex 100 -437.5 38.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 100 -437.5 38.7
vertex 50 -487.5 40
vertex 100 -487.5 45.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 100 -437.5 38.7
vertex 100 -487.5 45.9
vertex 150 -437.5 37.7
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 150 -437.5 37.7
vertex 100 -487.5 45.9
vertex 150 -487.5 41.3
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 150 -437.5 37.7
vertex 150 -487.5 41.3
vertex 200 -437.5 37.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 200 -437.5 37.8
vertex 150 -487.5 41.3
vertex 200 -487.5 39
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 200 -437.5 37.8
vertex 200 -487.5 39
vertex 250 -437.5 44.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 250 -437.5 44.2
vertex 200 -487.5 39
vertex 250 -487.5 44.6
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 250 -437.5 44.2
vertex 250 -487.5 44.6
vertex 300 -437.5 39
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 300 -437.5 39
vertex 250 -487.5 44.6
vertex 300 -487.5 47.2
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 300 -437.5 39
vertex 300 -487.5 47.2
vertex 350 -437.5 49.1
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 350 -437.5 49.1
vertex 300 -487.5 47.2
vertex 350 -487.5 55
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 350 -437.5 49.1
vertex 350 -487.5 55
vertex 400 -437.5 56.2
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 400 -437.5 56.2
vertex 350 -487.5 55
vertex 400 -487.5 64.9
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 400 -437.5 56.2
vertex 400 -487.5 64.9
vertex 450 -437.5 64.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 450 -437.5 64.5
vertex 400 -487.5 64.9
vertex 450 -487.5 73.3
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 450 -437.5 64.5
vertex 450 -487.5 73.3
vertex 500 -437.5 71.6
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 500 -437.5 71.6
vertex 450 -487.5 73.3
vertex 500 -487.5 79.6
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 500 -437.5 71.6
vertex 500 -487.5 79.6
vertex 550 -437.5 75.3
endloop
endfacet
facet normal -0.2 0.3 1
outer loop
vertex 550 -437.5 75.3
vertex 500 -487.5 79.6
vertex 550 -487.5 88.5
endloop
endfacet
facet normal -0.2 0.2 0.9
outer loop
vertex 550 -437.5 75.3
vertex 550 -487.5 88.5
vertex 600 -437.5 87.8
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 600 -437.5 87.8
vertex 550 -487.5 88.5
vertex 600 -487.5 92.5
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 600 -437.5 87.8
vertex 600 -487.5 92.5
vertex 650 -437.5 96.4
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 650 -437.5 96.4
vertex 600 -487.5 92.5
vertex 650 -487.5 96.9
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 650 -437.5 96.4
vertex 650 -487.5 96.9
vertex 700 -437.5 102
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 700 -437.5 102
vertex 650 -487.5 96.9
vertex 700 -487.5 107
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 700 -437.5 102
vertex 700 -487.5 107
vertex 750 -437.5 120.4
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 750 -437.5 120.4
vertex 700 -487.5 107
vertex 750 -487.5 120.2
endloop
endfacet
facet normal -0.1 0 1
outer loop
vertex 750 -437.5 120.4
vertex 750 -487.5 120.2
vertex 800 -437.5 127.2
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 800 -437.5 127.2
vertex 750 -487.5 120.2
vertex 800 -487.5 140.4
endloop
endfacet
facet normal 0.1 0.6 0.8
outer loop
vertex -700 -487.5 127.1
vertex -700 -537.5 163.3
vertex -650 -487.5 123.5
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -650 -487.5 123.5
vertex -700 -537.5 163.3
vertex -650 -537.5 146.6
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -650 -487.5 123.5
vertex -650 -537.5 146.6
vertex -600 -487.5 104.9
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -600 -487.5 104.9
vertex -650 -537.5 146.6
vertex -600 -537.5 130.5
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -600 -487.5 104.9
vertex -600 -537.5 130.5
vertex -550 -487.5 89
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -550 -487.5 89
vertex -600 -537.5 130.5
vertex -550 -537.5 111.4
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -550 -487.5 89
vertex -550 -537.5 111.4
vertex -500 -487.5 84.8
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -500 -487.5 84.8
vertex -550 -537.5 111.4
vertex -500 -537.5 95.6
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -500 -487.5 84.8
vertex -500 -537.5 95.6
vertex -450 -487.5 79
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -450 -487.5 79
vertex -500 -537.5 95.6
vertex -450 -537.5 83.1
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -450 -487.5 79
vertex -450 -537.5 83.1
vertex -400 -487.5 80.6
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex -400 -487.5 80.6
vertex -450 -537.5 83.1
vertex -400 -537.5 86.2
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -400 -487.5 80.6
vertex -400 -537.5 86.2
vertex -350 -487.5 70
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -350 -487.5 70
vertex -400 -537.5 86.2
vertex -350 -537.5 81.1
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -350 -487.5 70
vertex -350 -537.5 81.1
vertex -300 -487.5 62.6
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -300 -487.5 62.6
vertex -350 -537.5 81.1
vertex -300 -537.5 71.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -300 -487.5 62.6
vertex -300 -537.5 71.2
vertex -250 -487.5 61
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -250 -487.5 61
vertex -300 -537.5 71.2
vertex -250 -537.5 65
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -250 -487.5 61
vertex -250 -537.5 65
vertex -200 -487.5 60.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex -200 -487.5 60.9
vertex -250 -537.5 65
vertex -200 -537.5 66
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -200 -487.5 60.9
vertex -200 -537.5 66
vertex -150 -487.5 56.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -150 -487.5 56.4
vertex -200 -537.5 66
vertex -150 -537.5 62.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -150 -487.5 56.4
vertex -150 -537.5 62.4
vertex -100 -487.5 52.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -100 -487.5 52.3
vertex -150 -537.5 62.4
vertex -100 -537.5 60.2
endloop
endfacet
facet normal 0.3 0.2 1
outer loop
vertex -100 -487.5 52.3
vertex -100 -537.5 60.2
vertex -50 -487.5 38
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -50 -487.5 38
vertex -100 -537.5 60.2
vertex -50 -537.5 55.8
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -50 -487.5 38
vertex -50 -537.5 55.8
vertex 0 -487.5 41.4
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 0 -487.5 41.4
vertex -50 -537.5 55.8
vertex 0 -537.5 49.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 0 -487.5 41.4
vertex 0 -537.5 49.2
vertex 50 -487.5 40
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 50 -487.5 40
vertex 0 -537.5 49.2
vertex 50 -537.5 43.3
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 50 -487.5 40
vertex 50 -537.5 43.3
vertex 100 -487.5 45.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 100 -487.5 45.9
vertex 50 -537.5 43.3
vertex 100 -537.5 44.8
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 100 -487.5 45.9
vertex 100 -537.5 44.8
vertex 150 -487.5 41.3
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 150 -487.5 41.3
vertex 100 -537.5 44.8
vertex 150 -537.5 41.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -487.5 41.3
vertex 150 -537.5 41.6
vertex 200 -487.5 39
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 200 -487.5 39
vertex 150 -537.5 41.6
vertex 200 -537.5 41.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 200 -487.5 39
vertex 200 -537.5 41.7
vertex 250 -487.5 44.6
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 250 -487.5 44.6
vertex 200 -537.5 41.7
vertex 250 -537.5 52.2
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 250 -487.5 44.6
vertex 250 -537.5 52.2
vertex 300 -487.5 47.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 300 -487.5 47.2
vertex 250 -537.5 52.2
vertex 300 -537.5 53.6
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 300 -487.5 47.2
vertex 300 -537.5 53.6
vertex 350 -487.5 55
endloop
endfacet
facet normal -0.2 0.2 0.9
outer loop
vertex 350 -487.5 55
vertex 300 -537.5 53.6
vertex 350 -537.5 66.7
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 350 -487.5 55
vertex 350 -537.5 66.7
vertex 400 -487.5 64.9
endloop
endfacet
facet normal -0.2 0.2 0.9
outer loop
vertex 400 -487.5 64.9
vertex 350 -537.5 66.7
vertex 400 -537.5 77.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 400 -487.5 64.9
vertex 400 -537.5 77.5
vertex 450 -487.5 73.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 450 -487.5 73.3
vertex 400 -537.5 77.5
vertex 450 -537.5 85.9
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 450 -487.5 73.3
vertex 450 -537.5 85.9
vertex 500 -487.5 79.6
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 500 -487.5 79.6
vertex 450 -537.5 85.9
vertex 500 -537.5 92.5
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 500 -487.5 79.6
vertex 500 -537.5 92.5
vertex 550 -487.5 88.5
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 550 -487.5 88.5
vertex 500 -537.5 92.5
vertex 550 -537.5 96.3
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 550 -487.5 88.5
vertex 550 -537.5 96.3
vertex 600 -487.5 92.5
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 600 -487.5 92.5
vertex 550 -537.5 96.3
vertex 600 -537.5 97
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 600 -487.5 92.5
vertex 600 -537.5 97
vertex 650 -487.5 96.9
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 650 -487.5 96.9
vertex 600 -537.5 97
vertex 650 -537.5 90.9
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 650 -487.5 96.9
vertex 650 -537.5 90.9
vertex 700 -487.5 107
endloop
endfacet
facet normal -0.2 -0.1 1
outer loop
vertex 700 -487.5 107
vertex 650 -537.5 90.9
vertex 700 -537.5 103.5
endloop
endfacet
facet normal -0.3 -0.1 1
outer loop
vertex 700 -487.5 107
vertex 700 -537.5 103.5
vertex 750 -487.5 120.2
endloop
endfacet
facet normal -0.3 0 1
outer loop
vertex 750 -487.5 120.2
vertex 700 -537.5 103.5
vertex 750 -537.5 118
endloop
endfacet
facet normal -0.4 0 0.9
outer loop
vertex 750 -487.5 120.2
vertex 750 -537.5 118
vertex 800 -487.5 140.4
endloop
endfacet
facet normal -0.5 0.1 0.9
outer loop
vertex 800 -487.5 140.4
vertex 750 -537.5 118
vertex 800 -537.5 143.5
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -700 -537.5 163.3
vertex -700 -587.5 185.6
vertex -650 -537.5 146.6
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -650 -537.5 146.6
vertex -700 -587.5 185.6
vertex -650 -587.5 169.3
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -650 -537.5 146.6
vertex -650 -587.5 169.3
vertex -600 -537.5 130.5
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -600 -537.5 130.5
vertex -650 -587.5 169.3
vertex -600 -587.5 149.7
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -600 -537.5 130.5
vertex -600 -587.5 149.7
vertex -550 -537.5 111.4
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -550 -537.5 111.4
vertex -600 -587.5 149.7
vertex -550 -587.5 129.2
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -550 -537.5 111.4
vertex -550 -587.5 129.2
vertex -500 -537.5 95.6
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -500 -537.5 95.6
vertex -550 -587.5 129.2
vertex -500 -587.5 116.9
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -500 -537.5 95.6
vertex -500 -587.5 116.9
vertex -450 -537.5 83.1
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -450 -537.5 83.1
vertex -500 -587.5 116.9
vertex -450 -587.5 104.8
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -450 -537.5 83.1
vertex -450 -587.5 104.8
vertex -400 -537.5 86.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -400 -537.5 86.2
vertex -450 -587.5 104.8
vertex -400 -587.5 98.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -400 -537.5 86.2
vertex -400 -587.5 98.9
vertex -350 -537.5 81.1
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -350 -537.5 81.1
vertex -400 -587.5 98.9
vertex -350 -587.5 94.4
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -350 -537.5 81.1
vertex -350 -587.5 94.4
vertex -300 -537.5 71.2
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -300 -537.5 71.2
vertex -350 -587.5 94.4
vertex -300 -587.5 85
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -300 -537.5 71.2
vertex -300 -587.5 85
vertex -250 -537.5 65
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -250 -537.5 65
vertex -300 -587.5 85
vertex -250 -587.5 78.2
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -250 -537.5 65
vertex -250 -587.5 78.2
vertex -200 -537.5 66
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -200 -537.5 66
vertex -250 -587.5 78.2
vertex -200 -587.5 76.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -200 -537.5 66
vertex -200 -587.5 76.9
vertex -150 -537.5 62.4
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -150 -537.5 62.4
vertex -200 -587.5 76.9
vertex -150 -587.5 71.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -150 -537.5 62.4
vertex -150 -587.5 71.7
vertex -100 -537.5 60.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -100 -537.5 60.2
vertex -150 -587.5 71.7
vertex -100 -587.5 64.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -100 -537.5 60.2
vertex -100 -587.5 64.6
vertex -50 -537.5 55.8
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -50 -537.5 55.8
vertex -100 -587.5 64.6
vertex -50 -587.5 64.8
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -50 -537.5 55.8
vertex -50 -587.5 64.8
vertex 0 -537.5 49.2
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 0 -537.5 49.2
vertex -50 -587.5 64.8
vertex 0 -587.5 54.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 0 -537.5 49.2
vertex 0 -587.5 54.4
vertex 50 -537.5 43.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 50 -537.5 43.3
vertex 0 -587.5 54.4
vertex 50 -587.5 52.1
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 50 -537.5 43.3
vertex 50 -587.5 52.1
vertex 100 -537.5 44.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 100 -537.5 44.8
vertex 50 -587.5 52.1
vertex 100 -587.5 47.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 100 -537.5 44.8
vertex 100 -587.5 47.8
vertex 150 -537.5 41.6
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 150 -537.5 41.6
vertex 100 -587.5 47.8
vertex 150 -587.5 44.9
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 150 -537.5 41.6
vertex 150 -587.5 44.9
vertex 200 -537.5 41.7
endloop
endfacet
facet normal -0.1 0.1 1
outer loop
vertex 200 -537.5 41.7
vertex 150 -587.5 44.9
vertex 200 -587.5 47.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 200 -537.5 41.7
vertex 200 -587.5 47.7
vertex 250 -537.5 52.2
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 250 -537.5 52.2
vertex 200 -587.5 47.7
vertex 250 -587.5 56.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 250 -537.5 52.2
vertex 250 -587.5 56.7
vertex 300 -537.5 53.6
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 300 -537.5 53.6
vertex 250 -587.5 56.7
vertex 300 -587.5 63.1
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 300 -537.5 53.6
vertex 300 -587.5 63.1
vertex 350 -537.5 66.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 350 -537.5 66.7
vertex 300 -587.5 63.1
vertex 350 -587.5 72.7
endloop
endfacet
facet normal -0.2 0.1 1
outer loop
vertex 350 -537.5 66.7
vertex 350 -587.5 72.7
vertex 400 -537.5 77.5
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 400 -537.5 77.5
vertex 350 -587.5 72.7
vertex 400 -587.5 89.3
endloop
endfacet
facet normal -0.2 0.2 1
outer loop
vertex 400 -537.5 77.5
vertex 400 -587.5 89.3
vertex 450 -537.5 85.9
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 450 -537.5 85.9
vertex 400 -587.5 89.3
vertex 450 -587.5 105.3
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 450 -537.5 85.9
vertex 450 -587.5 105.3
vertex 500 -537.5 92.5
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 500 -537.5 92.5
vertex 450 -587.5 105.3
vertex 500 -587.5 107.2
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 500 -537.5 92.5
vertex 500 -587.5 107.2
vertex 550 -537.5 96.3
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex 550 -537.5 96.3
vertex 500 -587.5 107.2
vertex 550 -587.5 99.2
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 550 -537.5 96.3
vertex 550 -587.5 99.2
vertex 600 -537.5 97
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 600 -537.5 97
vertex 550 -587.5 99.2
vertex 600 -587.5 92.8
endloop
endfacet
facet normal 0.1 -0.1 1
outer loop
vertex 600 -537.5 97
vertex 600 -587.5 92.8
vertex 650 -537.5 90.9
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 650 -537.5 90.9
vertex 600 -587.5 92.8
vertex 650 -587.5 90.1
endloop
endfacet
facet normal -0.2 0 1
outer loop
vertex 650 -537.5 90.9
vertex 650 -587.5 90.1
vertex 700 -537.5 103.5
endloop
endfacet
facet normal 0 -0.3 1
outer loop
vertex 700 -537.5 103.5
vertex 650 -587.5 90.1
vertex 700 -587.5 87.8
endloop
endfacet
facet normal -0.3 -0.3 0.9
outer loop
vertex 700 -537.5 103.5
vertex 700 -587.5 87.8
vertex 750 -537.5 118
endloop
endfacet
facet normal -0.3 -0.2 0.9
outer loop
vertex 750 -537.5 118
vertex 700 -587.5 87.8
vertex 750 -587.5 105.9
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 750 -537.5 118
vertex 750 -587.5 105.9
vertex 800 -537.5 143.5
endloop
endfacet
facet normal -0.5 -0.1 0.8
outer loop
vertex 800 -537.5 143.5
vertex 750 -587.5 105.9
vertex 800 -587.5 137
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -700 -587.5 185.6
vertex -700 -637.5 193.8
vertex -650 -587.5 169.3
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -650 -587.5 169.3
vertex -700 -637.5 193.8
vertex -650 -637.5 179.2
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -650 -587.5 169.3
vertex -650 -637.5 179.2
vertex -600 -587.5 149.7
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -600 -587.5 149.7
vertex -650 -637.5 179.2
vertex -600 -637.5 163
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -600 -587.5 149.7
vertex -600 -637.5 163
vertex -550 -587.5 129.2
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -550 -587.5 129.2
vertex -600 -637.5 163
vertex -550 -637.5 138.9
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -550 -587.5 129.2
vertex -550 -637.5 138.9
vertex -500 -587.5 116.9
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -500 -587.5 116.9
vertex -550 -637.5 138.9
vertex -500 -637.5 132.9
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -500 -587.5 116.9
vertex -500 -637.5 132.9
vertex -450 -587.5 104.8
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -450 -587.5 104.8
vertex -500 -637.5 132.9
vertex -450 -637.5 122.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -450 -587.5 104.8
vertex -450 -637.5 122.6
vertex -400 -587.5 98.9
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -400 -587.5 98.9
vertex -450 -637.5 122.6
vertex -400 -637.5 114.6
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -400 -587.5 98.9
vertex -400 -637.5 114.6
vertex -350 -587.5 94.4
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -350 -587.5 94.4
vertex -400 -637.5 114.6
vertex -350 -637.5 108.9
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -350 -587.5 94.4
vertex -350 -637.5 108.9
vertex -300 -587.5 85
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -300 -587.5 85
vertex -350 -637.5 108.9
vertex -300 -637.5 98.7
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -300 -587.5 85
vertex -300 -637.5 98.7
vertex -250 -587.5 78.2
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex -250 -587.5 78.2
vertex -300 -637.5 98.7
vertex -250 -637.5 96.3
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex -250 -587.5 78.2
vertex -250 -637.5 96.3
vertex -200 -587.5 76.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -200 -587.5 76.9
vertex -250 -637.5 96.3
vertex -200 -637.5 89.7
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -200 -587.5 76.9
vertex -200 -637.5 89.7
vertex -150 -587.5 71.7
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -150 -587.5 71.7
vertex -200 -637.5 89.7
vertex -150 -637.5 83.9
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -150 -587.5 71.7
vertex -150 -637.5 83.9
vertex -100 -587.5 64.6
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -100 -587.5 64.6
vertex -150 -637.5 83.9
vertex -100 -637.5 72.8
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -100 -587.5 64.6
vertex -100 -637.5 72.8
vertex -50 -587.5 64.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -50 -587.5 64.8
vertex -100 -637.5 72.8
vertex -50 -637.5 61.6
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex -50 -587.5 64.8
vertex -50 -637.5 61.6
vertex 0 -587.5 54.4
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 0 -587.5 54.4
vertex -50 -637.5 61.6
vertex 0 -637.5 51.5
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 0 -587.5 54.4
vertex 0 -637.5 51.5
vertex 50 -587.5 52.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -587.5 52.1
vertex 0 -637.5 51.5
vertex 50 -637.5 53.4
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 50 -587.5 52.1
vertex 50 -637.5 53.4
vertex 100 -587.5 47.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 100 -587.5 47.8
vertex 50 -637.5 53.4
vertex 100 -637.5 54.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 100 -587.5 47.8
vertex 100 -637.5 54.2
vertex 150 -587.5 44.9
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 150 -587.5 44.9
vertex 100 -637.5 54.2
vertex 150 -637.5 57.8
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 150 -587.5 44.9
vertex 150 -637.5 57.8
vertex 200 -587.5 47.7
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 200 -587.5 47.7
vertex 150 -637.5 57.8
vertex 200 -637.5 61.1
endloop
endfacet
facet normal -0.2 0.3 1
outer loop
vertex 200 -587.5 47.7
vertex 200 -637.5 61.1
vertex 250 -587.5 56.7
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 250 -587.5 56.7
vertex 200 -637.5 61.1
vertex 250 -637.5 71.9
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 250 -587.5 56.7
vertex 250 -637.5 71.9
vertex 300 -587.5 63.1
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 300 -587.5 63.1
vertex 250 -637.5 71.9
vertex 300 -637.5 76.6
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 300 -587.5 63.1
vertex 300 -637.5 76.6
vertex 350 -587.5 72.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 350 -587.5 72.7
vertex 300 -637.5 76.6
vertex 350 -637.5 78.5
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 350 -587.5 72.7
vertex 350 -637.5 78.5
vertex 400 -587.5 89.3
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 400 -587.5 89.3
vertex 350 -637.5 78.5
vertex 400 -637.5 99.1
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 400 -587.5 89.3
vertex 400 -637.5 99.1
vertex 450 -587.5 105.3
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 450 -587.5 105.3
vertex 400 -637.5 99.1
vertex 450 -637.5 113.6
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 450 -587.5 105.3
vertex 450 -637.5 113.6
vertex 500 -587.5 107.2
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 500 -587.5 107.2
vertex 450 -637.5 113.6
vertex 500 -637.5 120.7
endloop
endfacet
facet normal 0.2 0.3 1
outer loop
vertex 500 -587.5 107.2
vertex 500 -637.5 120.7
vertex 550 -587.5 99.2
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex 550 -587.5 99.2
vertex 500 -637.5 120.7
vertex 550 -637.5 102.8
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 550 -587.5 99.2
vertex 550 -637.5 102.8
vertex 600 -587.5 92.8
endloop
endfacet
facet normal 0.2 0 1
outer loop
vertex 600 -587.5 92.8
vertex 550 -637.5 102.8
vertex 600 -637.5 92.5
endloop
endfacet
facet normal 0.1 0 1
outer loop
vertex 600 -587.5 92.8
vertex 600 -637.5 92.5
vertex 650 -587.5 90.1
endloop
endfacet
facet normal 0.2 -0.2 1
outer loop
vertex 650 -587.5 90.1
vertex 600 -637.5 92.5
vertex 650 -637.5 81.5
endloop
endfacet
facet normal 0 -0.2 1
outer loop
vertex 650 -587.5 90.1
vertex 650 -637.5 81.5
vertex 700 -587.5 87.8
endloop
endfacet
facet normal 0 -0.1 1
outer loop
vertex 700 -587.5 87.8
vertex 650 -637.5 81.5
vertex 700 -637.5 83.8
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 700 -587.5 87.8
vertex 700 -637.5 83.8
vertex 750 -587.5 105.9
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 750 -587.5 105.9
vertex 700 -637.5 83.8
vertex 750 -637.5 100.8
endloop
endfacet
facet normal -0.5 -0.1 0.8
outer loop
vertex 750 -587.5 105.9
vertex 750 -637.5 100.8
vertex 800 -587.5 137
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 800 -587.5 137
vertex 750 -637.5 100.8
vertex 800 -637.5 123.9
endloop
endfacet
facet normal 0.3 -0.1 1
outer loop
vertex -700 -637.5 193.8
vertex -700 -687.5 189.8
vertex -650 -637.5 179.2
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -650 -637.5 179.2
vertex -700 -687.5 189.8
vertex -650 -687.5 184.3
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -650 -637.5 179.2
vertex -650 -687.5 184.3
vertex -600 -637.5 163
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -600 -637.5 163
vertex -650 -687.5 184.3
vertex -600 -687.5 175
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -600 -637.5 163
vertex -600 -687.5 175
vertex -550 -637.5 138.9
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex -550 -637.5 138.9
vertex -600 -687.5 175
vertex -550 -687.5 162.9
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -550 -637.5 138.9
vertex -550 -687.5 162.9
vertex -500 -637.5 132.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -500 -637.5 132.9
vertex -550 -687.5 162.9
vertex -500 -687.5 147.9
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -500 -637.5 132.9
vertex -500 -687.5 147.9
vertex -450 -637.5 122.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -450 -637.5 122.6
vertex -500 -687.5 147.9
vertex -450 -687.5 140.5
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -450 -637.5 122.6
vertex -450 -687.5 140.5
vertex -400 -637.5 114.6
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -400 -637.5 114.6
vertex -450 -687.5 140.5
vertex -400 -687.5 128.4
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -400 -637.5 114.6
vertex -400 -687.5 128.4
vertex -350 -637.5 108.9
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -350 -637.5 108.9
vertex -400 -687.5 128.4
vertex -350 -687.5 115.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -350 -637.5 108.9
vertex -350 -687.5 115.1
vertex -300 -637.5 98.7
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -300 -637.5 98.7
vertex -350 -687.5 115.1
vertex -300 -687.5 112.4
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -300 -637.5 98.7
vertex -300 -687.5 112.4
vertex -250 -637.5 96.3
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex -250 -637.5 96.3
vertex -300 -687.5 112.4
vertex -250 -687.5 111.9
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -250 -637.5 96.3
vertex -250 -687.5 111.9
vertex -200 -637.5 89.7
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -200 -637.5 89.7
vertex -250 -687.5 111.9
vertex -200 -687.5 104.9
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -200 -637.5 89.7
vertex -200 -687.5 104.9
vertex -150 -637.5 83.9
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -150 -637.5 83.9
vertex -200 -687.5 104.9
vertex -150 -687.5 98.8
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -150 -637.5 83.9
vertex -150 -687.5 98.8
vertex -100 -637.5 72.8
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -100 -637.5 72.8
vertex -150 -687.5 98.8
vertex -100 -687.5 81.9
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -100 -637.5 72.8
vertex -100 -687.5 81.9
vertex -50 -637.5 61.6
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -50 -637.5 61.6
vertex -100 -687.5 81.9
vertex -50 -687.5 66.9
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -50 -637.5 61.6
vertex -50 -687.5 66.9
vertex 0 -637.5 51.5
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 0 -637.5 51.5
vertex -50 -687.5 66.9
vertex 0 -687.5 64.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 0 -637.5 51.5
vertex 0 -687.5 64.2
vertex 50 -637.5 53.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex 50 -637.5 53.4
vertex 0 -687.5 64.2
vertex 50 -687.5 60.8
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 50 -637.5 53.4
vertex 50 -687.5 60.8
vertex 100 -637.5 54.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 100 -637.5 54.2
vertex 50 -687.5 60.8
vertex 100 -687.5 62.2
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 100 -637.5 54.2
vertex 100 -687.5 62.2
vertex 150 -637.5 57.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 150 -637.5 57.8
vertex 100 -687.5 62.2
vertex 150 -687.5 69.8
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 150 -637.5 57.8
vertex 150 -687.5 69.8
vertex 200 -637.5 61.1
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 200 -637.5 61.1
vertex 150 -687.5 69.8
vertex 200 -687.5 78
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 200 -637.5 61.1
vertex 200 -687.5 78
vertex 250 -637.5 71.9
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 250 -637.5 71.9
vertex 200 -687.5 78
vertex 250 -687.5 83.7
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 250 -637.5 71.9
vertex 250 -687.5 83.7
vertex 300 -637.5 76.6
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 300 -637.5 76.6
vertex 250 -687.5 83.7
vertex 300 -687.5 91.1
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 300 -637.5 76.6
vertex 300 -687.5 91.1
vertex 350 -637.5 78.5
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 350 -637.5 78.5
vertex 300 -687.5 91.1
vertex 350 -687.5 90.3
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 350 -637.5 78.5
vertex 350 -687.5 90.3
vertex 400 -637.5 99.1
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 400 -637.5 99.1
vertex 350 -687.5 90.3
vertex 400 -687.5 107.1
endloop
endfacet
facet normal -0.3 0.2 0.9
outer loop
vertex 400 -637.5 99.1
vertex 400 -687.5 107.1
vertex 450 -637.5 113.6
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 450 -637.5 113.6
vertex 400 -687.5 107.1
vertex 450 -687.5 126.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 450 -637.5 113.6
vertex 450 -687.5 126.4
vertex 500 -637.5 120.7
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 500 -637.5 120.7
vertex 450 -687.5 126.4
vertex 500 -687.5 132.3
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex 500 -637.5 120.7
vertex 500 -687.5 132.3
vertex 550 -637.5 102.8
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex 550 -637.5 102.8
vertex 500 -687.5 132.3
vertex 550 -687.5 123.1
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex 550 -637.5 102.8
vertex 550 -687.5 123.1
vertex 600 -637.5 92.5
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex 600 -637.5 92.5
vertex 550 -687.5 123.1
vertex 600 -687.5 101.9
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex 600 -637.5 92.5
vertex 600 -687.5 101.9
vertex 650 -637.5 81.5
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex 650 -637.5 81.5
vertex 600 -687.5 101.9
vertex 650 -687.5 86.7
endloop
endfacet
facet normal 0 0.1 1
outer loop
vertex 650 -637.5 81.5
vertex 650 -687.5 86.7
vertex 700 -637.5 83.8
endloop
endfacet
facet normal 0.2 -0.1 1
outer loop
vertex 700 -637.5 83.8
vertex 650 -687.5 86.7
vertex 700 -687.5 77.7
endloop
endfacet
facet normal -0.3 -0.1 0.9
outer loop
vertex 700 -637.5 83.8
vertex 700 -687.5 77.7
vertex 750 -637.5 100.8
endloop
endfacet
facet normal -0.2 -0.3 0.9
outer loop
vertex 750 -637.5 100.8
vertex 700 -687.5 77.7
vertex 750 -687.5 87.4
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 750 -637.5 100.8
vertex 750 -687.5 87.4
vertex 800 -637.5 123.9
endloop
endfacet
facet normal -0.4 -0.2 0.9
outer loop
vertex 800 -637.5 123.9
vertex 750 -687.5 87.4
vertex 800 -687.5 110.1
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -700 -687.5 189.8
vertex -700 -737.5 194.8
vertex -650 -687.5 184.3
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -650 -687.5 184.3
vertex -700 -737.5 194.8
vertex -650 -737.5 196.5
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -650 -687.5 184.3
vertex -650 -737.5 196.5
vertex -600 -687.5 175
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -600 -687.5 175
vertex -650 -737.5 196.5
vertex -600 -737.5 183.7
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -600 -687.5 175
vertex -600 -737.5 183.7
vertex -550 -687.5 162.9
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -550 -687.5 162.9
vertex -600 -737.5 183.7
vertex -550 -737.5 187.3
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex -550 -687.5 162.9
vertex -550 -737.5 187.3
vertex -500 -687.5 147.9
endloop
endfacet
facet normal 0.4 0.3 0.9
outer loop
vertex -500 -687.5 147.9
vertex -550 -737.5 187.3
vertex -500 -737.5 166
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -500 -687.5 147.9
vertex -500 -737.5 166
vertex -450 -687.5 140.5
endloop
endfacet
facet normal 0.3 0.1 0.9
outer loop
vertex -450 -687.5 140.5
vertex -500 -737.5 166
vertex -450 -737.5 147.5
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -450 -687.5 140.5
vertex -450 -737.5 147.5
vertex -400 -687.5 128.4
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -400 -687.5 128.4
vertex -450 -737.5 147.5
vertex -400 -737.5 133.3
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -400 -687.5 128.4
vertex -400 -737.5 133.3
vertex -350 -687.5 115.1
endloop
endfacet
facet normal 0.2 0.1 1
outer loop
vertex -350 -687.5 115.1
vertex -400 -737.5 133.3
vertex -350 -737.5 122.4
endloop
endfacet
facet normal 0.1 0.1 1
outer loop
vertex -350 -687.5 115.1
vertex -350 -737.5 122.4
vertex -300 -687.5 112.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -300 -687.5 112.4
vertex -350 -737.5 122.4
vertex -300 -737.5 123.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -300 -687.5 112.4
vertex -300 -737.5 123.7
vertex -250 -687.5 111.9
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex -250 -687.5 111.9
vertex -300 -737.5 123.7
vertex -250 -737.5 127.6
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -250 -687.5 111.9
vertex -250 -737.5 127.6
vertex -200 -687.5 104.9
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -200 -687.5 104.9
vertex -250 -737.5 127.6
vertex -200 -737.5 122.7
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -200 -687.5 104.9
vertex -200 -737.5 122.7
vertex -150 -687.5 98.8
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -150 -687.5 98.8
vertex -200 -737.5 122.7
vertex -150 -737.5 115.6
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -150 -687.5 98.8
vertex -150 -737.5 115.6
vertex -100 -687.5 81.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -100 -687.5 81.9
vertex -150 -737.5 115.6
vertex -100 -737.5 97.6
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -100 -687.5 81.9
vertex -100 -737.5 97.6
vertex -50 -687.5 66.9
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -50 -687.5 66.9
vertex -100 -737.5 97.6
vertex -50 -737.5 80.1
endloop
endfacet
facet normal 0.1 0.3 1
outer loop
vertex -50 -687.5 66.9
vertex -50 -737.5 80.1
vertex 0 -687.5 64.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 0 -687.5 64.2
vertex -50 -737.5 80.1
vertex 0 -737.5 75.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 0 -687.5 64.2
vertex 0 -737.5 75.2
vertex 50 -687.5 60.8
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 50 -687.5 60.8
vertex 0 -737.5 75.2
vertex 50 -737.5 72.2
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 50 -687.5 60.8
vertex 50 -737.5 72.2
vertex 100 -687.5 62.2
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 100 -687.5 62.2
vertex 50 -737.5 72.2
vertex 100 -737.5 77.6
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 100 -687.5 62.2
vertex 100 -737.5 77.6
vertex 150 -687.5 69.8
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 150 -687.5 69.8
vertex 100 -737.5 77.6
vertex 150 -737.5 85.8
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 150 -687.5 69.8
vertex 150 -737.5 85.8
vertex 200 -687.5 78
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 200 -687.5 78
vertex 150 -737.5 85.8
vertex 200 -737.5 93.8
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 200 -687.5 78
vertex 200 -737.5 93.8
vertex 250 -687.5 83.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 250 -687.5 83.7
vertex 200 -737.5 93.8
vertex 250 -737.5 95.6
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex 250 -687.5 83.7
vertex 250 -737.5 95.6
vertex 300 -687.5 91.1
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 300 -687.5 91.1
vertex 250 -737.5 95.6
vertex 300 -737.5 108.4
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 300 -687.5 91.1
vertex 300 -737.5 108.4
vertex 350 -687.5 90.3
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 350 -687.5 90.3
vertex 300 -737.5 108.4
vertex 350 -737.5 110.4
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 350 -687.5 90.3
vertex 350 -737.5 110.4
vertex 400 -687.5 107.1
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 400 -687.5 107.1
vertex 350 -737.5 110.4
vertex 400 -737.5 123.7
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 400 -687.5 107.1
vertex 400 -737.5 123.7
vertex 450 -687.5 126.4
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 450 -687.5 126.4
vertex 400 -737.5 123.7
vertex 450 -737.5 141.7
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 450 -687.5 126.4
vertex 450 -737.5 141.7
vertex 500 -687.5 132.3
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 500 -687.5 132.3
vertex 450 -737.5 141.7
vertex 500 -737.5 151.5
endloop
endfacet
facet normal 0.2 0.4 0.9
outer loop
vertex 500 -687.5 132.3
vertex 500 -737.5 151.5
vertex 550 -687.5 123.1
endloop
endfacet
facet normal -0.1 0.5 0.8
outer loop
vertex 550 -687.5 123.1
vertex 500 -737.5 151.5
vertex 550 -737.5 155
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex 550 -687.5 123.1
vertex 550 -737.5 155
vertex 600 -687.5 101.9
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex 600 -687.5 101.9
vertex 550 -737.5 155
vertex 600 -737.5 133.1
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex 600 -687.5 101.9
vertex 600 -737.5 133.1
vertex 650 -687.5 86.7
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex 650 -687.5 86.7
vertex 600 -737.5 133.1
vertex 650 -737.5 114
endloop
endfacet
facet normal 0.2 0.5 0.9
outer loop
vertex 650 -687.5 86.7
vertex 650 -737.5 114
vertex 700 -687.5 77.7
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex 700 -687.5 77.7
vertex 650 -737.5 114
vertex 700 -737.5 97.6
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 700 -687.5 77.7
vertex 700 -737.5 97.6
vertex 750 -687.5 87.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex 750 -687.5 87.4
vertex 700 -737.5 97.6
vertex 750 -737.5 97.5
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 750 -687.5 87.4
vertex 750 -737.5 97.5
vertex 800 -687.5 110.1
endloop
endfacet
facet normal -0.4 0.1 0.9
outer loop
vertex 800 -687.5 110.1
vertex 750 -737.5 97.5
vertex 800 -737.5 117
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -700 -737.5 194.8
vertex -700 -787.5 206.3
vertex -650 -737.5 196.5
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -650 -737.5 196.5
vertex -700 -787.5 206.3
vertex -650 -787.5 213.5
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -650 -737.5 196.5
vertex -650 -787.5 213.5
vertex -600 -737.5 183.7
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -600 -737.5 183.7
vertex -650 -787.5 213.5
vertex -600 -787.5 201.2
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex -600 -737.5 183.7
vertex -600 -787.5 201.2
vertex -550 -737.5 187.3
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex -550 -737.5 187.3
vertex -600 -787.5 201.2
vertex -550 -787.5 208.1
endloop
endfacet
facet normal 0.4 0.4 0.9
outer loop
vertex -550 -737.5 187.3
vertex -550 -787.5 208.1
vertex -500 -737.5 166
endloop
endfacet
facet normal 0.5 0.1 0.8
outer loop
vertex -500 -737.5 166
vertex -550 -787.5 208.1
vertex -500 -787.5 174.6
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -500 -737.5 166
vertex -500 -787.5 174.6
vertex -450 -737.5 147.5
endloop
endfacet
facet normal 0.4 0.1 0.9
outer loop
vertex -450 -737.5 147.5
vertex -500 -787.5 174.6
vertex -450 -787.5 152.2
endloop
endfacet
facet normal 0.3 0.1 1
outer loop
vertex -450 -737.5 147.5
vertex -450 -787.5 152.2
vertex -400 -737.5 133.3
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -400 -737.5 133.3
vertex -450 -787.5 152.2
vertex -400 -787.5 141.4
endloop
endfacet
facet normal 0.2 0.2 1
outer loop
vertex -400 -737.5 133.3
vertex -400 -787.5 141.4
vertex -350 -737.5 122.4
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -350 -737.5 122.4
vertex -400 -787.5 141.4
vertex -350 -787.5 134.4
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -350 -737.5 122.4
vertex -350 -787.5 134.4
vertex -300 -737.5 123.7
endloop
endfacet
facet normal 0 0.2 1
outer loop
vertex -300 -737.5 123.7
vertex -350 -787.5 134.4
vertex -300 -787.5 136.4
endloop
endfacet
facet normal -0.1 0.2 1
outer loop
vertex -300 -737.5 123.7
vertex -300 -787.5 136.4
vertex -250 -737.5 127.6
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex -250 -737.5 127.6
vertex -300 -787.5 136.4
vertex -250 -787.5 144.7
endloop
endfacet
facet normal 0.1 0.3 0.9
outer loop
vertex -250 -737.5 127.6
vertex -250 -787.5 144.7
vertex -200 -737.5 122.7
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex -200 -737.5 122.7
vertex -250 -787.5 144.7
vertex -200 -787.5 143.4
endloop
endfacet
facet normal 0.1 0.4 0.9
outer loop
vertex -200 -737.5 122.7
vertex -200 -787.5 143.4
vertex -150 -737.5 115.6
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -150 -737.5 115.6
vertex -200 -787.5 143.4
vertex -150 -787.5 127.6
endloop
endfacet
facet normal 0.3 0.2 0.9
outer loop
vertex -150 -737.5 115.6
vertex -150 -787.5 127.6
vertex -100 -737.5 97.6
endloop
endfacet
facet normal 0.2 0.3 0.9
outer loop
vertex -100 -737.5 97.6
vertex -150 -787.5 127.6
vertex -100 -787.5 115.9
endloop
endfacet
facet normal 0.3 0.3 0.9
outer loop
vertex -100 -737.5 97.6
vertex -100 -787.5 115.9
vertex -50 -737.5 80.1
endloop
endfacet
facet normal 0.4 0.2 0.9
outer loop
vertex -50 -737.5 80.1
vertex -100 -787.5 115.9
vertex -50 -787.5 91.4
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex -50 -737.5 80.1
vertex -50 -787.5 91.4
vertex 0 -737.5 75.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 0 -737.5 75.2
vertex -50 -787.5 91.4
vertex 0 -787.5 84.2
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 0 -737.5 75.2
vertex 0 -787.5 84.2
vertex 50 -737.5 72.2
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 50 -737.5 72.2
vertex 0 -787.5 84.2
vertex 50 -787.5 85.4
endloop
endfacet
facet normal -0.1 0.3 1
outer loop
vertex 50 -737.5 72.2
vertex 50 -787.5 85.4
vertex 100 -737.5 77.6
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 100 -737.5 77.6
vertex 50 -787.5 85.4
vertex 100 -787.5 99.2
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 100 -737.5 77.6
vertex 100 -787.5 99.2
vertex 150 -737.5 85.8
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 150 -737.5 85.8
vertex 100 -787.5 99.2
vertex 150 -787.5 105.2
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 150 -737.5 85.8
vertex 150 -787.5 105.2
vertex 200 -737.5 93.8
endloop
endfacet
facet normal -0.1 0.3 0.9
outer loop
vertex 200 -737.5 93.8
vertex 150 -787.5 105.2
vertex 200 -787.5 111.4
endloop
endfacet
facet normal 0 0.3 0.9
outer loop
vertex 200 -737.5 93.8
vertex 200 -787.5 111.4
vertex 250 -737.5 95.6
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 250 -737.5 95.6
vertex 200 -787.5 111.4
vertex 250 -787.5 118.2
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 250 -737.5 95.6
vertex 250 -787.5 118.2
vertex 300 -737.5 108.4
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 300 -737.5 108.4
vertex 250 -787.5 118.2
vertex 300 -787.5 127.6
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 300 -737.5 108.4
vertex 300 -787.5 127.6
vertex 350 -737.5 110.4
endloop
endfacet
facet normal 0 0.4 0.9
outer loop
vertex 350 -737.5 110.4
vertex 300 -787.5 127.6
vertex 350 -787.5 130.1
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 350 -737.5 110.4
vertex 350 -787.5 130.1
vertex 400 -737.5 123.7
endloop
endfacet
facet normal -0.2 0.4 0.9
outer loop
vertex 400 -737.5 123.7
vertex 350 -787.5 130.1
vertex 400 -787.5 143.3
endloop
endfacet
facet normal -0.3 0.3 0.9
outer loop
vertex 400 -737.5 123.7
vertex 400 -787.5 143.3
vertex 450 -737.5 141.7
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 450 -737.5 141.7
vertex 400 -787.5 143.3
vertex 450 -787.5 155.4
endloop
endfacet
facet normal -0.2 0.3 0.9
outer loop
vertex 450 -737.5 141.7
vertex 450 -787.5 155.4
vertex 500 -737.5 151.5
endloop
endfacet
facet normal -0.3 0.4 0.9
outer loop
vertex 500 -737.5 151.5
vertex 450 -787.5 155.4
vertex 500 -787.5 174
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 500 -737.5 151.5
vertex 500 -787.5 174
vertex 550 -737.5 155
endloop
endfacet
facet normal -0.1 0.4 0.9
outer loop
vertex 550 -737.5 155
vertex 500 -787.5 174
vertex 550 -787.5 178.4
endloop
endfacet
facet normal 0.4 0.4 0.8
outer loop
vertex 550 -737.5 155
vertex 550 -787.5 178.4
vertex 600 -737.5 133.1
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex 600 -737.5 133.1
vertex 550 -787.5 178.4
vertex 600 -787.5 162.2
endloop
endfacet
facet normal 0.3 0.5 0.8
outer loop
vertex 600 -737.5 133.1
vertex 600 -787.5 162.2
vertex 650 -737.5 114
endloop
endfacet
facet normal 0.4 0.4 0.8
outer loop
vertex 650 -737.5 114
vertex 600 -787.5 162.2
vertex 650 -787.5 139.4
endloop
endfacet
facet normal 0.3 0.4 0.9
outer loop
vertex 650 -737.5 114
vertex 650 -787.5 139.4
vertex 700 -737.5 97.6
endloop
endfacet
facet normal 0.5 0.2 0.8
outer loop
vertex 700 -737.5 97.6
vertex 650 -787.5 139.4
vertex 700 -787.5 110.8
endloop
endfacet
facet normal 0 0.3 1
outer loop
vertex 700 -737.5 97.6
vertex 700 -787.5 110.8
vertex 750 -737.5 97.5
endloop
endfacet
facet normal 0.1 0.2 1
outer loop
vertex 750 -737.5 97.5
vertex 700 -787.5 110.8
vertex 750 -787.5 106.7
endloop
endfacet
facet normal -0.4 0.2 0.9
outer loop
vertex 750 -737.5 97.5
vertex 750 -787.5 106.7
vertex 800 -737.5 117
endloop
endfacet
facet normal -0.3 0.1 0.9
outer loop
vertex 800 -737.5 117
vertex 750 -787.5 106.7
vertex 800 -787.5 123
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
