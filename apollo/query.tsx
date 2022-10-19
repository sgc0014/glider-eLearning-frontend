import { gql, useMutation } from '@apollo/client';

export const CREATE_COURSE = gql`
  mutation CreateCourse(
    $title: String!,
    $description: String!,
    $imageUrl: String!
  ) {
    createCourse(
      title: $title,
      description: $description,
      imageUrl: $imageUrl
    ) {
      title
    }
  }
`;
