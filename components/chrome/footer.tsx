import { footer } from "@/content/site";

export function Footer() {
  return (
    <footer className="foot">
      <span>{footer.left}</span>
      <span>{footer.right}</span>
    </footer>
  );
}
