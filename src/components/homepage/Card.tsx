import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from "lucide-react";

type CardProps = {
  title: string;
  description: string;
  url: string,
  image?: string;
  imageAlt?: string;
};

export default function Card({
  title,
  description,
  url,
  image,
  imageAlt = "",
}: CardProps) {
  return (
    <Link href={url} className="bg-white flex flex-col w-[450px] h-[200px] shadow-md rounded-md p-6">
      <div className="flex justify-between mb-2 h-fit">
        <h2 className="font-oswald text-4xl font-light uppercase tracking-[0.02em] leading-none">{title}</h2>
        <ArrowRight aria-hidden="true" className="size-6" />
      </div>
      <div className="flex flex-1 gap-8">
        <p className="font-open-sans flex-1 text-xl leading-9">{description}</p>
        {image && (
          <div className="relative aspect-square">
            <img src={image} alt={imageAlt} className="absolute size-full rounded-sm object-cover" />
          </div>
        )}
      </div>
    </Link>
  );
}

/*
export default function Card({
  title,
  description,
  image,
  imageAlt = "",
}: CardProps) {
  return (
    <article className="flex h-[200px] w-full max-w-[450px] items-start gap-4 rounded-md border-2 border-gray-100 bg-white p-6">
      <div className="min-w-0 flex-1">
        <h4 className="text-2xl font-bold leading-8">{title}</h4>
        <p className="mt-2 font-medium leading-relaxed text-gray-400">
          {description}
        </p>
      </div>

      {image && (
        <img
          src={image}
          alt={imageAlt}
          className="size-32 shrink-0 self-center rounded-sm object-cover"
        />
      )}

      <div className="flex h-8 shrink-0 items-center">
        <ArrowRight aria-hidden="true" className="size-6" />
      </div>
    </article>
  );
}
*/