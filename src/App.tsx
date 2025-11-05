import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import DataTable from "./components/DataTable";
import ImportExport from "./components/ImportExport";

const App: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Dynamic Data Table Manager
      </Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <ImportExport />
      </Paper>

      <Paper sx={{ p: 2 }}>
        <DataTable />
      </Paper>

      <Box sx={{ mt: 4, color: "text.secondary", fontSize: 12 }}>
        Built with React, Redux Toolkit, MUI, TypeScript, PapaParse.
      </Box>
    </Container>
  );
};

export default App;
