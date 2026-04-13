import { useParams } from 'react-router'
import { Container, Text } from '@/components'

export function Project() {
  const { slug } = useParams()

  return (
    <Container size="sm">
      <div className="pt-16 pb-16">
        <Text as="h1" size="3xl" weight="semibold" leading="tight">
          {slug ?? 'Project'}
        </Text>
      </div>
    </Container>
  )
}
