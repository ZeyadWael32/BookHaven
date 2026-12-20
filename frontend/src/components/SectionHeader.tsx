import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  linkTo: string;
}

export default function SectionHeader({ title, subtitle, linkTo }: Props) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-3xl font-bold text-ink">{title}</h2>
          <span className="hidden h-px w-40 bg-gold sm:block" />
        </div>
        <p className="mt-1 font-serif text-ink/80">{subtitle}</p>
      </div>

      <Link
        to={linkTo}
        className="flex items-center gap-1 font-medium text-gold hover:opacity-80 transition-opacity duration-200"
      >
        View all
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
