import { Button } from "@mui/material";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-azul flex justify-between items-center px-[8%] py-4">
      <img src="/logo.jpg" alt="Valens+" className="h-[52px] rounded-md" />

      <a href="#waitlist">
        <Button
          variant="contained"
          sx={{
            background: "#2dbecb",
            borderRadius: "12px",
            textTransform: "none",
            fontWeight: 700,
            padding: "10px 20px",
            "&:hover": { background: "#e77c5e" },
          }}
        >
          Solicitar acceso anticipado
        </Button>
      </a>
    </header>
  );
}
