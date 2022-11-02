import { gql, useMutation } from '@apollo/client';

//Auth
export const LOGIN = gql`
  mutation login($title: String!, $description: String!) {
    login(username: $username, password: $password) {
      access_token
      user
    }
  }
`;

//

//Courses
export const CREATE_COURSE = gql`
  mutation CreateCourse(
    $title: String!
    $description: String!
    $imageUrl: String!
  ) {
    createCourse(
      title: $title
      description: $description
      imageUrl: $imageUrl
    ) {
      title
    }
  }
`;

//
