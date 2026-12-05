import { Stack } from "@mui/material";

const ThumbnailWrapper = ({ children }) => {
	return (
		<Stack sx={{ width: { md: "40%", xs: "100%" }, height: { md: "28%", xs: "auto" } }}>
			<img
				style={{
					borderRadius: "12px",
					width: "100%",
					height: "200px",
					objectFit: "cover",
				}}
				src={children}
				alt="thumbnail"
			/>
		</Stack>
	);
};

export default ThumbnailWrapper;
