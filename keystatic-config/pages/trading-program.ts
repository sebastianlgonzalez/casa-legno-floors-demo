import {singleton, fields} from "@keystatic/core";

export const tradingProgram = singleton({
	label: "Trading Program",
	path: "content/pages/trading-program",
	format: {data: "json"},
	schema: {
		title: fields.text({label: "Page Title"}),
		subheading: fields.text({label: "Subheading"}),

		intro: fields.array(
			fields.text({label: "Paragraph", multiline: true}),
			{
				label: "Paragraphs",
				itemLabel: (props) => props.value.slice(0, 60) || "Paragraph",
			},
		),

		groups: fields.array(
			fields.object({
				title: fields.text({label: "Group Title"}),
				text: fields.text({label: "Description"}),
				items: fields.array(
					fields.text({label: "Item", multiline: true}),
					{
						label: "Items",
						itemLabel: (props) => props.value || "Item",
					},
				),
			}),
			{
				label: "Groups",
				itemLabel: (props) => props.fields.title.value || "Group",
			},
		),

		closingText: fields.text({label: "Closing Text", multiline: true}),
		buttonLabel: fields.text({label: "Button Label"}),

	},
});