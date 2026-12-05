import { Button, Stack } from "@mui/material";

const smallLinkSx = {
	minWidth: 0,
	px: 1,
	py: 0.25,
	fontSize: "0.75rem",
	fontWeight: 600,
	color: "#8a579c",
	"&:hover": { backgroundColor: "#f4ebf7" },
};

const ButtonWrapper = ({
	link,
	text,
	abs,
	index,
	activeIndex,
	handleClick,
}) => {
	if (link) {
		return (
			<Stack sx={{ mr: 0.5, mt: 1 }}>
				<Button variant="text" size="small" sx={smallLinkSx} href={link} target="_blank">
					{text}
				</Button>
			</Stack>
		);
	}

	if (abs) {
		return (
			<Stack sx={{ mr: 0.5, mt: 1 }}>
				<Button
					key={index}
					variant="text"
					size="small"
					sx={smallLinkSx}
					onClick={() => handleClick(index)}
					style={
						activeIndex == index
							? {
									backgroundColor: "#bf55cf",
									color: "white",
							  }
							: null
					}
				>
					{text}
				</Button>
			</Stack>
		);
	}
};

export default ButtonWrapper;
