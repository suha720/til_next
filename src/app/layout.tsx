// import './'

interface RootLayoutProps {
  children: React.ReactNode;
}

function RootLayout({ children }: RootLayoutProps) {
  return (
    <html>
      <body>
        <div className="wrap">
          <header></header>
          <main>{children}</main>
          <footer></footer>
        </div>
      </body>
    </html>
  );
}

export default RootLayout;
