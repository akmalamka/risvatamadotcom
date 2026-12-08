import { groq } from '#imports'

export const pageQuery = groq`
  *[
    _type == 'pages'
    && url.current == $slug
  ][0] {
    title,
    description,
    ogImage,
    components[] {
      ...,
      _type == 'heroTitle' => {
        ...,
      },
      _type == 'imageMarquee' => {
        ...,
        images[]{
          _key,
          alt,
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      },
      _type == 'imageText' => {
        ...,
        title,
        body {
          en[],
          id[],
        },
        image {
          alt,
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      },
    },
  }
`