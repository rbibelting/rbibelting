# Google reviews

The left column loads the saved snapshot and original RBI carousel after hydration.
The carousel requests the public GRWidget embed JSON for the current hostname.
The widget key is public. The GRWidget account controls synchronization and domain access.
The feed format is provider-controlled and may change. Keep the attribution link.

Check the homepage on desktop and mobile. Confirm the GRWidget JSON returns 200,
compare rating and count to the summary, and test both arrows. Block the JSON
request and reload to test the saved fallback. The fallback also activates on
invalid responses or a five-second timeout. This widget does not use /api/reviews.
