export const metadata = { title: "Page not found" };
export default function NotFound() {
  return <div className="grid min-h-[70vh] place-items-center px-5 text-center"><div>
    <p className="grad-text font-display text-7xl font-extrabold">404</p>
    <p className="mt-3 text-mute">That page doesn’t exist. Head back to the start.</p>
    <a href="/" className="grad glow mt-6 inline-flex min-h-11 items-center rounded-full px-6 font-semibold">Back to home</a></div></div>;
}
