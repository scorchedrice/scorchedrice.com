import * as path from "path"
import {GatsbyNode} from "gatsby";
import {AllPostsQueryResult} from "@/shared/types/graphqlTypes";
import { categories, categoryPageUrl } from "./src/shared/const/categoryUrl";
import fs from "fs-extra";

export const createSchemaCustomization: GatsbyNode["createSchemaCustomization"] = ({ actions }) => {
  actions.createTypes(`
    type Mdx implements Node {
      frontmatter: MdxFrontmatter
    }

    type MdxFrontmatter {
      hero_image_alt: String
    }
  `);
};

export const onCreateWebpackConfig: GatsbyNode["onCreateWebpackConfig"] = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: {
        "@/components": path.resolve(__dirname, "src/components"),
        "@/lib/utils": path.resolve(__dirname, "src/lib/utils"),
        "@/widgets": path.resolve(__dirname, "src/widgets"),
        "@/features": path.resolve(__dirname, "src/features"),
        "@/shared": path.resolve(__dirname, "src/shared"),
        "@/templates": path.resolve(__dirname, "src/templates"),
      },
    },
  })
}

export const createPages : GatsbyNode["createPages"] = async ({ graphql, actions }) => {
  const { createPage } = actions;
  const blogTemplate = path.resolve("src/templates/blog-main.tsx");
  const results = await graphql<AllPostsQueryResult>(`
  query AllPostsForPagination {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        frontmatter {
          category
          slug
          title
          tags
          date(formatString: "YYYY-MM-DD")
          hero_image_alt
          hero_image {
            childImageSharp {
              gatsbyImageData
            }
          }
        }
        id
      }
    }
  }
`);

  if (!results.data) throw new Error("GraphQL error!");
  const posts = results.data.allMdx.nodes;
  const postsPerPage = 5;
  for (const category of categories) {
    const postList = category === "전체" ? posts : posts.filter(post => post.frontmatter.category === category);
    const totalPages = Math.ceil(postList.length / postsPerPage);

    for (let i = 0; i < totalPages; i++) {
      createPage({
        path: categoryPageUrl(category, i + 1),
        component: blogTemplate,
        context: {
          category,
          limit: postsPerPage,
          skip: i * postsPerPage,
          currentPage: i + 1,
          totalPages,
        },
      });
    }
  }

  const searchIndexPath = path.join("public", "search-index.json");
  await fs.outputJSON(searchIndexPath, posts);
}
