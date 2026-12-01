"use client";

import {useState} from "react";
import Link from "next/link";
import {cn} from "@/src/utils/cn";

type NavLink = {href: string; label: string};

export default function MobileNav({links}: {links: NavLink[]}) {
	const [open, setOpen] = useState(false);

	return (
		<>
			<button
				className="nav:hidden flex flex-col gap-1.5 items-center justify-center w-8 h-8 absolute right-4 top-1/2 -translate-y-1/2 p-1"
				onClick={() => setOpen((v) => !v)}
				aria-label="Toggle menu"
				aria-expanded={open}
			>
				<span
					className={cn(
						"block w-6 h-0.5 bg-stone-300 rounded-full transition-transform duration-300 origin-center",
						open && "translate-y-2 rotate-45 bg-white"
					)}
				/>
				<span
					className={cn(
						"block w-6 h-0.5 bg-stone-300 rounded-full transition-opacity duration-300",
						open && "opacity-0"
					)}
				/>
				<span
					className={cn(
						"block w-6 h-0.5 bg-stone-300 rounded-full transition-transform duration-300 origin-center",
						open && "-translate-y-2 -rotate-45 bg-white"
					)}
				/>
			</button>

			<div
				className={cn(
					"fixed top-20 right-0 z-50 overflow-hidden nav:hidden",
					!open && "pointer-events-none"
				)}
			>
				<ul
					className={cn(
						"transition-transform duration-300 ease-in-out",
						"bg-stone-950 border-l border-b border-stone-900 min-w-[140px] max-h-[80vh] overflow-y-auto",
						"flex flex-col gap-6 p-8",
						"font-sans font-medium text-[13px] uppercase tracking-[2px] text-stone-300",
						open ? "translate-x-0" : "translate-x-full"
					)}
				>
					{links.map((link) => (
						<li key={link.href}>
							<Link
								href={link.href}
								onClick={() => setOpen(false)}
								className="block py-2 border-b border-stone-900 transition-colors duration-300 hover:text-white whitespace-nowrap"
							>
								{link.label}
							</Link>
						</li>
					))}
				</ul>
			</div>

			{open && (
				<div
					className="fixed inset-0 z-40 nav:hidden"
					onClick={() => setOpen(false)}
				/>
			)}
		</>
	);
}
