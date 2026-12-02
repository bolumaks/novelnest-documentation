import { Link } from "react-router-dom";
import { DocLayout } from "@/components/layout/DocLayout";

export default function License() {
  return (
    <DocLayout>
      <div className="container p-6">
        <h1 className="text-3xl font-bold text-primary mb-6">NovelNest licenses</h1>
        <p className="mb-4">
          The Regular and Extended licenses include the same mobile app, web
          panels, backend source code, product features and setup documentation.
          The same support scope applies to both licenses.
        </p>
        <p className="mb-4">
          For installation assistance, bug fixes and usage guidance, see the{" "}
          <Link className="underline" to="/docs/support">NovelNest support guide</Link>.
        </p>
        <p>
          Choose a license based on the permitted use of your end product.
          Review the <a className="underline" href="https://codecanyon.net/licenses/standard">official Envato license terms</a>.
        </p>
      </div>
    </DocLayout>
  );
}
