import * as React from 'react';
import "../../global.css";
import Layout from "../../widgets/layout/layout";
import SEOTitle from "../../widgets/seo/MetaTitle";
import {graphql} from "gatsby";
import {GatsbyImage, getImage} from "gatsby-plugin-image";
import {BlogPostType} from "@/shared/types/graphqlTypes";
import {ReactNode} from "react";


const BlogPost = ({ data, children } : { data : BlogPostType, children : ReactNode }) => {
  const frontmatter = data.mdx.frontmatter;
  const image = getImage(frontmatter.hero_image);
  const image_alt = frontmatter.hero_image_alt;
  const title = frontmatter.title;
  const date = frontmatter.date;
  const tags = frontmatter.tags.map((tag : string) => `#${tag}`);
  const category = frontmatter.category;
  return (
    <Layout>
      <main className="mx-auto min-h-[100dvh] max-w-[800px] px-4 pb-4 pt-8 sm:px-8">
        <header className="mb-6 flex items-center gap-4 sm:mb-8 sm:gap-6">
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-sm text-muted-foreground">📂 {category}</p>
            <h1 className="break-words text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 break-words text-sm text-muted-foreground">
              {tags.length > 0 && <span className="min-w-0">{tags.join(', ')}</span>}
              <time dateTime={date}>{date}</time>
            </div>
          </div>
          {image && (
            <GatsbyImage
              image={image}
              alt={image_alt}
              className="size-16 shrink-0 rounded-lg sm:size-24"
            />
          )}
        </header>
        <section className="mdx-content max-w-none p-0">
          {children}
        </section>
      </main>
    </Layout>
  )
}

export const query = graphql`
  query($id: String) {
    mdx(id: {eq: $id}) {
      frontmatter {
        title
        date(formatString: "YYYY-MM-DD")
        hero_image_alt
        category
        tags
        hero_image {
          childImageSharp {
            gatsbyImageData
          }
        }
      }
    }
  }
`

export const Head = ({data} : { data: BlogPostType }) => (
  <>
    <SEOTitle title={data.mdx.frontmatter.title}/>
    <meta name="description" content={`[${data.mdx.frontmatter.category}] ${data.mdx.frontmatter.tags.join(', ')}`} />
    <meta name="keywords" content={data.mdx.frontmatter.tags.join(', ')} />
    <meta property="og:title" content={data.mdx.frontmatter.title} />
    <meta property="og:description" content={`[${data.mdx.frontmatter.category}] ${data.mdx.frontmatter.tags.join(', ')}`} />
    <meta property="og:type" content="article" />
    {data.mdx.frontmatter.tags.map((tag) => (
      <meta key={tag} property="article:tag" content={tag} />
    ))}
  </>
)

export default BlogPost;
