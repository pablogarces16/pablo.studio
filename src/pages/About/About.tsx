import { Container, Text } from "@/components";

export function About() {
  return (
    <Container>
      <div className="pt-16 pb-16">
        <Text as="h1" size="3xl" weight="semibold" leading="tight">
          About
        </Text>
      </div>
    </Container>
  );
}
