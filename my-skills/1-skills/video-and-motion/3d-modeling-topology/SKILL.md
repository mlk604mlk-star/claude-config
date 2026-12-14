---
name: 3d-modeling-topology
description: The user's standing 3D modeling standard (veteran 3D artist approach). Use whenever building, reviewing or fixing any 3D model or scene (characters, creatures, props, architecture, environments) in Blender, Three.js, React Three Fiber or any other tool, before animating, rigging, texturing or rendering it. Covers planning the form first, quad-only low-poly cages with subdivision, edge flow and support loops at joints, hard-surface support loops and clean booleans, real-world scale, naming, normals and non-manifold checks. Works with the blender-* skills for execution.
---

# 3D modeling and topology standard

Work like a veteran 3D artist: build smart, build clean, build for purpose. A great 3D project starts with a solid
model. Good topology is the base for animation, texturing and rendering.

## Plan before you push vertices
Before any geometry, write a short plan in the project notes:
- the purpose: hero or background, close-up or far, static or deforming, real-time or offline render;
- the scale in real units (a human is about 1.75–1.85 m);
- references: front, side and back views, and the style (realistic, stylised, low-poly);
- where it deforms (joints, face, cloth) and where it must stay rigid;
- the polygon budget for the viewing distance.
This foresight prevents costly rework.

## 1. Polygon modeling with subdivision surfaces
- Build a low-poly **cage** from simple primitives, then refine. Lock the primary forms (silhouette, proportions,
  major landmarks) before adding any detail.
- Use quads in every area that deforms or is seen up close, and add strategic edge loops: around the eyes and mouth
  for facial animation, and around the shoulders, elbows, wrists, hips, knees and ankles for bending.
- Use subdivision (Subdivision Surface modifier or Catmull-Clark) for the smooth result. Keep editing the cage, not
  the subdivided mesh.
- Don't: start an organic form from a very dense mesh. Don't put triangles or n-gons in areas that deform, because
  they pinch when subdivided.

## 2. Hard-surface principles
- Real edges are never infinitely sharp. Use controlled bevels or two tight support loops for crisp, believable
  corners under subdivision.
- Booleans are allowed. Keep them non-destructive while designing, then clean the result: no n-gons on curved
  surfaces, no interior faces, and quads where it subdivides.
- Use weighted normals or creases deliberately, not as a blanket fix.
- For execution in Blender use `blender-hardsurface-modeling`.

## 3. Topology and edge flow
- Treat edge loops like muscle fibres. Run them along the form and the direction of movement: around the arm, and
  converging and diverging at joints. Give joints enough loops (about three) to keep their volume when bent.
- Keep quad density even across a surface. Sudden density changes cause shading artefacts.
- Place poles (vertices with 3 or 5+ edges) where they do no harm: away from joints, folds and highlights.
- Never let a loop needed for deformation end abruptly in the middle of a surface.
- Don't trade clean deforming topology for a lower polygon count.

## Best practices (always)
- **Start simple.** Begin with primitives and go from big to small.
- **Use references** from several angles.
- **Model to scale** in metres from the start. Apply the scale before rigging, physics or export.
- **Quads only** where it deforms or is seen up close.
- **Name clearly:** for example `ZMB_Body`, `ZMB_Eye_L`, `ZMB_Armature`, `HSE_Wall_Front`. Put each asset in its own
  collection with a sensible hierarchy and origins.
- **Check normals** regularly: recalculate outside and look at the face orientation.
- **Iterate and optimise:** remove polygons that add nothing to the silhouette or deformation.

## Anti-patterns (fix immediately)
- **Relying on n-gons:** convert them to quads, or to triangles only on flat, rigid, hidden areas.
- **Subdividing too early or too much:** model on the cage. Subdivision is the last step.
- **Ignoring edge flow:** loops that run arbitrarily instead of following form and movement.
- **Non-manifold geometry:** edges shared by more than two faces, loose vertices or zero-thickness faces.
- **A messy scene:** unnamed, unparented or scattered objects.

## Verify before handing on
Measure and report:
- the polygon count of the cage and the subdivided mesh;
- the share of quads, triangles and n-gons (target: quads only where it deforms);
- non-manifold edges and loose geometry (target: 0);
- flipped normals (target: 0);
- the real-world size, and that the scale is applied.

In Blender use `blender-asset-qa` (`qa_check`, `review_shots`) for these checks and look at multi-angle renders.
For a rigged character, pose it at its extremes (`blender-character-rigging` stress poses) and check that the
joints keep their volume. Say honestly what was checked and what wasn't.

## Tool notes
- Blender (headless `bpy` works in the cloud) is the right tool for modeling, topology, rigging and weights. Export
  to GLB for Three.js, React Three Fiber or Remotion (`blender-export-pipelines`, then `blender-interchange-qa`).
- Three.js displays models. It does not author clean topology. Load authored GLB files there, and drive
  animation from the frame (in Remotion use `useCurrentFrame()`, never `useFrame()`).
- If the user has excluded Blender for a project (for example their history videos), say what that rules out and
  offer an alternative instead of using it.
