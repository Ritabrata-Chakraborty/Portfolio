import { useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Code2,
  FileText,
  Image as ImageIcon,
  MonitorPlay,
  Newspaper,
  X,
} from "lucide-react";
import type { Links } from "../types";

const icons = {
  paper: FileText,
  poster: ImageIcon,
  project: MonitorPlay,
  blog: Newspaper,
  code: Code2,
  report: FileText,
  presentation: MonitorPlay,
  pdf: BookOpen,
};

export function ResourceLinks({ links = {} }: { links?: Links }) {
  return (
    <div className="resource-links">
      {Object.entries(links).map(([label, url]) => {
        const Icon = icons[label as keyof typeof icons] ?? FileText;
        return (
          <a key={label} href={url} target="_blank" rel="noreferrer">
            <Icon aria-hidden size={14} />
            {label.replaceAll("_", " ")}
          </a>
        );
      })}
    </div>
  );
}

export function Photo({
  image,
  alt,
  eager = false,
}: {
  image?: string;
  alt: string;
  eager?: boolean;
}) {
  return image ? (
    <img
      src={`${import.meta.env.BASE_URL}${image}`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  ) : null;
}

export function ImagePreview({
  image,
  title,
}: {
  image?: string;
  title: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (!image) return null;
  return (
    <>
      <button
        className="image-preview"
        aria-label={`Enlarge image: ${title}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Photo image={image} alt={title} />
      </button>
      <dialog
        className="image-dialog"
        ref={dialog}
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="close-image"
          aria-label="Close enlarged image"
          onClick={() => dialog.current?.close()}
        >
          <X size={16} aria-hidden /> Close
        </button>
        <Photo image={image} alt={title} />
        <p>{title}</p>
      </dialog>
    </>
  );
}

export function Section({
  id,
  title,
  kicker,
  className = "",
  children,
}: {
  id: string;
  title: string;
  kicker: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`page-section ${className}`}>
      <div className="wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{kicker}</span>
            <h2>{title}</h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function FilteredList<T>({
  items,
  categories,
  order = [],
  noun,
  className,
  render,
}: {
  items: T[];
  categories: (item: T) => string[];
  order?: string[];
  noun: string;
  className: string;
  render: (item: T) => ReactNode;
}) {
  const [selected, setSelected] = useState("All");
  const seen = [...new Set(items.flatMap(categories))];
  const ordered = [
    ...order.filter((item) => seen.includes(item)),
    ...seen.filter((item) => !order.includes(item)),
  ];
  const options = ["All", ...ordered];
  const visible = items.filter(
    (item) => selected === "All" || categories(item).includes(selected),
  );
  return (
    <>
      <div className="filter-bar" aria-label={`Filter ${noun}s`}>
        {options.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={selected === option}
            onClick={() => setSelected(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="result-count" aria-live="polite">
        {visible.length} {noun}
        {visible.length === 1 ? "" : "s"}
      </p>
      <div className={className}>{visible.map(render)}</div>
    </>
  );
}
