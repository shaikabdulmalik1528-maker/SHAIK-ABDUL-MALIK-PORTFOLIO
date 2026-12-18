# Scroll Character Frame Sequence (Optional Upgrade)

To activate true video-frame canvas scrubbing via `CinematicCharacterCanvas`, export a smooth, consistent character animation sequence as numbered JPEG frames in this folder:

- `public/assets/frames/frame_001.jpg`
- `public/assets/frames/frame_002.jpg`
- ...
- `public/assets/frames/frame_192.jpg`

When `frame_001.jpg` (and subsequent frames) exist on disk, `app/page.tsx` automatically renders `CinematicCharacterCanvas`. Otherwise, the portfolio runs the verified 2.5D scroll-driven portrait system (`PersistentCinematicCharacter`) using `malik-character-main.jpg` and `malik-character-profile.jpg`.

