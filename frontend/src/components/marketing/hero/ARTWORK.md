# Toy cab hero artwork

Generated with the built-in image generation tool. Runtime assets: `frontend/public/images/kubik-toy-captain.webp` and `frontend/public/images/kubik-toy-base.webp`.

## Artwork prompt

Use case: stylized-concept. Create a premium TOY / CLAY 3D cartoon taxi mascot for a website hero. Landscape 1536x1024 transparent background. A very compact CHUBBY rounded yellow taxi, deliberately exaggerated proportions: short body, big soft rounded cabin, tiny chunky black wheels, buttery yellow plastic, simplified geometry like a designer vinyl toy. Front points LEFT, three-quarter view showing front and near side. Entire car visible, centered with generous transparent margin all around. Small white roof taxi sign reading TAXI. Small crisp black KUBIK lettering on near door. A charming cartoon Indian male captain with an oversized round head, small black dot eyes, round nose, simple moustache, dark navy cap and navy uniform leans slightly out of the near-side driver's window, warm joyful smile. His near arm is raised in a friendly hello, with a simple rounded four-finger mitten-like hand. The raised hand is to the RIGHT of his face, fully against empty transparency, not overlapping the roof, head or car. Soft studio lighting, matte clay material, subtle specular highlights, ambient occlusion. Think handcrafted stop-motion toy, not realistic human or realistic automobile. Clean transparent background, no glow, no scenery, no road, no gradients behind the toy, no ground shadow, no UI, no speech bubble. Keep vehicle and hand comfortably inside canvas.

## Base layer edit prompt

Precise animation base-layer edit. Preserve the attached 1536x1024 image and its transparency, car, character face, hat, text and composition exactly. Remove ONLY the captain's raised bare forearm and hand on the RIGHT (skin-colored shape approximately x1108..1300 y292..518). Leave his navy short sleeve intact, with the sleeve opening at approximately x1120 y476. Reconstruct the yellow car pillar and empty transparent background naturally where the forearm and hand were. The arm and hand will be reattached as an independently moving layer, so do not change anything else. No hand remaining, no new objects, no added backdrop or shadows.

The hero uses an SVG clipping path to isolate the original arm and CSS transforms for the arrival, settle and two waves. The sequence runs once, supports replay, and respects reduced motion.
