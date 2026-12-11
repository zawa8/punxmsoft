import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page">
      <h1>page not found</h1>
      <p>this page does not exist. go back to the <Link href="/">home page</Link>.</p>
    </div>
  );
}
