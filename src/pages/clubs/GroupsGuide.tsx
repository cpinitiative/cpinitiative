import * as fs from "fs"
import * as path from "path"
import * as React from "react"
import type { GetStaticProps } from "next"
import { MDXRemote, type MDXRemoteSerializeResult } from "next-mdx-remote"
import { serialize } from "next-mdx-remote/serialize"
import Header from "../../components/Header"
import Layout from "../../components/Layout"
import SEO from "../../components/SEO"

type GroupsGuideProps = {
  mdxSource: MDXRemoteSerializeResult
}

export default function GroupsGuide({ mdxSource }: GroupsGuideProps) {
  return (
    <Layout>
      <SEO
        title="CPI Club LMS Guide"
        description="A guide to managing your club with the CPI Club Learning Management System."
      />
      <Header />
      <div className="margin-top-nav" />
      <div className="mx-auto max-w-4xl px-4 py-12">
        <article className="prose max-w-none">
          <MDXRemote {...mdxSource} />
        </article>
      </div>
    </Layout>
  )
}

export const getStaticProps: GetStaticProps<GroupsGuideProps> = async () => {
  const markdownPath = path.join(
    process.cwd(),
    "src/pages/clubs/GroupsGuide.md",
  )
  const markdown = fs.readFileSync(markdownPath, "utf8")

  return {
    props: {
      mdxSource: await serialize(markdown),
    },
  }
}
