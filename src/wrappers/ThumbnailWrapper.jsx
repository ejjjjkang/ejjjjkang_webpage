import { Stack } from "@mui/material";

const ThumbnailWrapper = ({ children }) => {
	return (
		<Stack
			sx={{
				width: { md: "20%", xs: "100%" },
				flexShrink: 0,
				justifyContent: "center",
			}}
		>
			<img
				style={{
					borderRadius: "12px",
					width: "100%",
					height: "110px",
					objectFit: "cover",
				}}
				src={children}
				alt="thumbnail"
			/>
		</Stack>
	);
};

export default ThumbnailWrapper;
