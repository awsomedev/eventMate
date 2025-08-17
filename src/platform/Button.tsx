import { styled } from "tamagui";
import { Box } from "./Box";
import { Text } from "./Text";

const ButtonFrame = styled(Box, {
  name: "Button",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "row",
  borderRadius: 12,
  paddingHorizontal: 14,
  height: 44,

  hoverStyle: {
    opacity: 0.95,
  },
  pressStyle: {
    transform: [{ scale: 0.98 }],
  },

  variants: {
    variant: {
      primary: {
        backgroundColor: "#111827",
      },
      secondary: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#111827",
      },
    },
    size: {
      sm: { height: 36, borderRadius: 10, paddingHorizontal: 12 },
      md: { height: 44, borderRadius: 12, paddingHorizontal: 14 },
      lg: { height: 52, borderRadius: 14, paddingHorizontal: 16 },
    },
    disabled: {
      true: { opacity: 0.5, pointerEvents: "none" },
    },
  } as const,

  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export type ButtonProps = React.ComponentProps<typeof ButtonFrame> & {
  children: React.ReactNode;
};

export const Button = ButtonFrame.styleable<ButtonProps>(
  ({ children, ...props }, ref) => {
    const isSecondary = (props as any).variant === "secondary";
    return (
      <ButtonFrame ref={ref} {...props}>
        <Text color={isSecondary ? "#111827" : "#FFFFFF"} fontWeight="700">
          {children}
        </Text>
      </ButtonFrame>
    );
  }
);

export default Button;
