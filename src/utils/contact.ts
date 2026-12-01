"use server";

export async function submitContactForm(
	prevState: unknown,
	formData: FormData
) {
	const name = formData.get("name") as string;
	const email = formData.get("email") as string;
	const phone = formData.get("phone") as string;
	const address = formData.get("address") as string;
	const message = formData.get("message") as string;

	try {
		const response = await fetch("https://emailer.alex-1c2.workers.dev", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"x-mailer-secret": process.env.MAILER_SECRET!
			},
			body: JSON.stringify({name, email, phone, address, message})
		});

		const data = (await response.json()) as {success: boolean; error?: string};

		if (!data.success) throw new Error(data.error || "Mailer worker failed");

		return {success: true, error: null};
	} catch (error) {
		console.error("Email sending failed:", error);
		return {
			success: false,
			error: "There was an error sending your message. Please try again later."
		};
	}
}
