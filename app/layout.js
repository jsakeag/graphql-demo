export const metadata = {
    title: 'GraphQL Concepts Demo',
    description: 'Interactive demonstration of all GraphQL concepts',
  }
  
  export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <head>
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body>{children}</body>
      </html>
    )
  }