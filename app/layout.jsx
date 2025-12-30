import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata = {
  title: {
    default: 'Forge Documentation',
    template: '%s - Forge Docs'
  },
  description: 'Documentation for Forge - A modern idea-to-execution desktop application',
}

const navbar = (
  <Navbar
    logo={<span style={{ fontWeight: 700 }}>Forge Documentation</span>}
    projectLink="https://github.com/pktikkani/forge"
  />
)

const footer = (
  <Footer>
    <p>Forge Desktop Application Documentation</p>
  </Footer>
)

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/pktikkani/forge-docs"
          sidebar={{ defaultMenuCollapseLevel: 2 }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
