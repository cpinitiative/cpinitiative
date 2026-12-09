import type { GetStaticProps } from "next"

export default function ClubsRedirect() {
  return null
}

export const getStaticProps: GetStaticProps = async () => ({
  redirect: {
    destination: "/clubs",
    permanent: true,
  },
})
