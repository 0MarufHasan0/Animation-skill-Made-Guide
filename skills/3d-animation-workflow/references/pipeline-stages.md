# 3D Pipeline Stages & Failure Modes

| Stage | Deliverable | Classic failure |
|---|---|---|
| Blockout | camera-matched gray scene | pretty model, unreadable shot |
| Modeling | deformable topology, true scale | pinched joints, scale drift between assets |
| Lookdev | palette/outline matched to style bible | photoreal asset in flat world |
| Rigging | FK/IK controls + limits + drivers documented | limits forgotten → anatomy breaks in animation |
| Animation | keys with arcs/easing, cycles on contacts | linear graph curves → robotic motion |
| Camera/light | lens + lighting states per bible | unmotivated moves, shadow acne/budget blowouts |
| Render | frames at spec, passes named | samples × frames never estimated → schedule slip |
| Comp/export | graded, spec-probed master | colour-management mismatch (double gamma) |

## Budget rule
Estimate render cost *per frame* on one test frame before committing a shot:
`total ≈ seconds/frame × frames`. If it breaks the schedule, change method
(2D/AI/hybrid) at method-selection time — not at deadline.
