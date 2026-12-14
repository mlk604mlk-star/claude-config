---
name: 3d-character-rigging
description: The user's standing character rigging standard (technical artist approach). Use whenever rigging, skinning, posing, animating or fixing any 3D character or creature (Blender armatures, glTF/GLB skins for Three.js or React Three Fiber, game engines), and before handing a rig to animation. Covers anatomical joint placement and hierarchy, weight painting (max 4 influences, smooth blends at joints), animator controls (root/COG, IK feet with pole targets, FK arms/spine, IK/FK switch), naming, scale, deformer order, performance and stress testing. Works with 3d-modeling-topology and the blender-* skills.
---

# Character rigging standard

Work like a technical artist: the rig is a tool for the animator, so build it for believable deformation, intuitive
control and speed. Think ahead to how an animator will use every control and how the mesh deforms under stress.

## 1. Joints and hierarchy
- Place each joint on the real anatomical pivot: knee and elbow on the bend axis (single-axis hinge), wrist parent of
  the hand, shoulder inside the deltoid, hip in the socket, spine as a chain from pelvis to neck to head.
- Clear parent chain: root -> COG/hips -> spine -> chest -> neck -> head; chest -> clavicle -> upper arm -> forearm ->
  hand; hips -> thigh -> shin -> foot -> toe. Never parent the head (or limbs) straight to the root.
- Give elbows and knees a tiny pre-bend in the rest pose so IK solves in the right direction.
- Root bone at the world origin on the ground, non-deforming; build at real-world scale (metres) with applied transforms.

## 2. Skinning and weights
- Smooth weight blends around elbows, knees, shoulders and hips: no sharp 0/1 transitions (candy-wrapper / pinching).
- Max 3-4 influences per vertex, normalised to 1.0; no unweighted vertices; rigid parts (eyes, teeth, props) parented
  to a single bone instead of skinned.
- Check volume at 90-degree bends; add a twist or helper bone only where a real problem shows.

## 3. Controls, IK and FK
- Expose a small, colour-coded control set, not every joint: root, COG, IK foot controls (with foot roll) + knee poles,
  FK arms (IK arm with pole + IK/FK switch when hands must plant), FK spine/neck/head.
- IK controls follow the root, so legs never detach when the character travels.
- Lock and hide channels animators must not touch; pivots aligned to the joints they drive.
- Name everything consistently: `L_`/`R_` or `.L`/`.R` sides, `_ctrl`, `_ik`, `_pole`, `_jnt` (match the engine).
- Bind/rest pose recoverable at any time (A-pose or T-pose).

## Deformer order and export
- Shape keys / correctives before the armature in the stack; armature last before export.
- For glTF/GLB: export deform bones only, bake constraint-driven animation (IK) to bone keys on export, one action per
  clip with a clear name, 30 fps loops that start and end on the same pose.

## Test before handover
Stress-test extreme poses and every cycle: no pinching, tearing, foot sliding, interpenetration or popping at IK/FK
switch; ground contact correct (feet on z=0); report influences, unweighted verts and clip list.

## Anti-patterns
Over-complicated control sets; arbitrary scale; hard-coded, non-modular rigs; wrong deformer order; controls with
pivots off their joints; legs that slide because IK does not follow the root; 10+ influences per vertex.
