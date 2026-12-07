import { Link } from "react-router";
function NotFoundPage() {
  return (
    <div className="text-center py-12 space-y-3">
      {" "}
      <h1 className="text-3xl font-bold">404</h1>{" "}
      <p className="text-gray-600">Page not found.</p>{" "}
      <Link to="/" className="text-indigo-600 hover:underline text-sm">
        {" "}
        ← Back to Dashboard{" "}
      </Link>{" "}
    </div>
  );
}
export default NotFoundPage;
