import { singleton, fields } from "@keystatic/core";

export const about = singleton({
    label: "About",
    path: "content/pages/about",
    format: { data: "json" },
    schema: {
        title: fields.text({ label: "Page Title" }),

        story: fields.array(
            fields.text({ label: "Paragraph", multiline: true }),
            {
                label: "Story Paragraphs",
                itemLabel: (props) => props.value || "Paragraph",
            },
        ),

        tipsHeading: fields.text({
			label: "Tips Heading",
		}),

        tipsDescription: fields.text({
			label: "Tips Description",
			multiline: true,
		}),

        tips: fields.array(
			fields.object({
				title: fields.text({label: "Section Title"}),
				items: fields.array(
					fields.text({label: "Tip", multiline: true}),
					{
						label: "Tips",
						itemLabel: (props) => props.value || "Tip",
					},
				),
			}),
			{
				label: "Tip Sections",
				itemLabel: (props) => props.fields.title.value || "Section",
			},
		),
    }
});
