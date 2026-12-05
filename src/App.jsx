import { Stack, Container, IconButton, Tooltip } from "@mui/material";
import DiamondIcon from "@mui/icons-material/Diamond";
import "./App.css";
import Menubar from "./wrappers/Menubar";
import Projects from "./sections/Projects";
import NonArchivalStudies from "./sections/NonArchivalStudies";
import AboutMe from "./sections/AboutMe";
import Resource from "./sections/Resource";
import DailyLog from "./sections/DailyLog";
import Main from "./sections/Main";
import ScrollToHashElement from "@cascadia-code/scroll-to-hash-element";
import { ReadingList } from "./sections/ReadingList";
import Divider from "@mui/material/Divider";

function App() {
	return (
		<Container
			className="inter-500"
			id="me"
			sx={{
				position: "relative",
				backgroundColor: "white",
				pt: "56px",
				minHeight: "100vh",
				boxShadow: "0 0 24px rgba(0, 0, 0, 0.06)",
			}}
		>
			{/* Client-only: reads `window` during render, so it must not run in the
			    prerender pass (scripts/prerender.mjs). */}
			{typeof window !== "undefined" && (
				<ScrollToHashElement behavior="smooth" />
			)}
			<Menubar />
			<Stack direction={"column"}>
				<Main />
				<Divider />
				{/* <AboutMe /> */}
				<Divider />
				<Projects />
				<Divider />
				<NonArchivalStudies />
				<Divider />
				<AboutMe />
				{/* <Divider /> */}
				{/* <Resource /> */}
				{/* <ReadingList /> */}
				{/* <DailyLog /> */}
			</Stack>
			{/* Creative mode: placeholder for now, behavior to come later */}
			<Tooltip title="Creative mode">
				<IconButton
					aria-label="Creative mode"
					sx={{
						position: "fixed",
						bottom: 24,
						right: 24,
						zIndex: 1200,
						color: "#8a579c",
						backgroundColor: "#f4ebf7",
						boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
						"&:hover": { backgroundColor: "#bf55cf", color: "#ffffff" },
					}}
				>
					<DiamondIcon />
				</IconButton>
			</Tooltip>
			<Stack
				component="footer"
				sx={{
					borderTop: "1px solid #eee",
					py: 3,
					mt: 4,
					textAlign: "center",
					color: "#999",
					fontSize: "0.85rem",
				}}
			>
				<a
					href="#me"
					style={{
						color: "#8a579c",
						textDecoration: "none",
						fontWeight: 600,
						marginBottom: "8px",
					}}
				>
					↑ Back to top
				</a>
				© {new Date().getFullYear()} Eun Jeong Kang. All rights reserved.
			</Stack>
		</Container>
	);
}

export default App;
