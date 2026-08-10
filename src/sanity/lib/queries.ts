import { groq } from 'next-sanity'

export const projectsQuery = groq`*[_type == "project"] | order(year desc) {
  _id,
  title,
  subtitle,
  description,
  longDescription,
  image,
  coverImage,
  year,
  github,
  live,
  tags,
  keyFeatures,
  architecture,
  techStack,
  highlights
}`

export const projectByIdQuery = groq`*[_type == "project" && _id == $id][0] {
  _id,
  title,
  subtitle,
  description,
  longDescription,
  image,
  coverImage,
  year,
  github,
  live,
  tags,
  keyFeatures,
  architecture,
  techStack,
  highlights
}`
