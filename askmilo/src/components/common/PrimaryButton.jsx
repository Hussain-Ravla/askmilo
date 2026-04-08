import { Button } from "@mui/material";

const PrimaryButton = ({ children }) => {
  return (
    <Button
      variant="contained"
      color="primary"
      sx={{
        width: "400px",   // from Figma
        height: "48px",   // from Figma
      }}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
