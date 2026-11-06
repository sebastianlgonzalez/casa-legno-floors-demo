import {singleton, fields} from "@keystatic/core";

export const products = singleton({
	label: "Products",
	path: "content/pages/products",
	format: {data: "json"},
	schema: {
		title: fields.text({label: "Page Title"}),

		speciesHeading: fields.text({label: "Wood Species Heading"}),
		species: fields.array(
			fields.text({label: "Species"}),
			{
				label: "Wood Species",
				itemLabel: (props) => props.value || "Species",
			},
		),

		finishesHeading: fields.text({label: "Wood Finishes Heading"}),
		finishes: fields.array(
			fields.text({label: "Finish"}),
			{
				label: "Wood Finishes",
				itemLabel: (props) => props.value || "Finish",
			},
		),

		infoHeading: fields.text({label: "More Info Heading"}),
		info: fields.array(
			fields.text({label: "Paragraph", multiline: true}),
			{
				label: "Paragraphs",
				itemLabel: (props) => props.value || "Paragraph",
			},
		),
	},
});