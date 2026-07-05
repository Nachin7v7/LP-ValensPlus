import { Button, type ButtonProps } from "@mui/material";
import { IconArrowRight } from "@/components/shared/Icons";

type Props = ButtonProps & {
  href?: string;
  withArrow?: boolean;
};

export function PrimaryButton({ children, href, withArrow, sx, ...props }: Props) {
  const button = (
    <Button
      variant="contained"
      disableElevation
      endIcon={withArrow ? <IconArrowRight className="w-4 h-4" /> : undefined}
      sx={{
        background: "linear-gradient(120deg, #e77c5e, #f2a154)",
        padding: "14px 26px",
        borderRadius: "14px",
        fontWeight: 700,
        textTransform: "none",
        fontSize: "1rem",
        boxShadow: "0 14px 30px -8px rgba(231,124,94,0.55)",
        transition: "all .25s ease",
        "&:hover": {
          background: "linear-gradient(120deg, #2dbecb, #1f9aa6)",
          boxShadow: "0 16px 34px -8px rgba(45,190,203,0.5)",
          transform: "translateY(-2px)",
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );

  return href ? <a href={href}>{button}</a> : button;
}

export function SecondaryButton({ children, href, sx, ...props }: Props) {
  const button = (
    <Button
      variant="outlined"
      sx={{
        borderColor: "#10417b",
        borderWidth: "1.5px",
        color: "#10417b",
        padding: "14px 26px",
        borderRadius: "14px",
        fontWeight: 700,
        textTransform: "none",
        fontSize: "1rem",
        transition: "all .25s ease",
        "&:hover": {
          borderColor: "#2dbecb",
          borderWidth: "1.5px",
          color: "#2dbecb",
          background: "rgba(45,190,203,0.06)",
          transform: "translateY(-2px)",
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );

  return href ? <a href={href}>{button}</a> : button;
}
