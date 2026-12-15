# Google reviews

The left column in src/components/justdial-reviews.tsx loads GRWidget after hydration.
Manage review selection and synchronization in the GRWidget account. The public
embed key identifies the widget. Never put a Google API key in this component.

Check the homepage on mobile and desktop. Scroll to the Google reviews panel,
verify the GRWidget JSON request succeeds and compare the displayed rating and
count with the response. Justdial and IndiaMART remain separate.

The carousel styles target the GRWidget grid layout. Test the arrows and dots after changing widget settings. If no cards load within eight seconds, the saved carousel loads without calling /api/reviews.
